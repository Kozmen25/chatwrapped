import JSZip from 'jszip';
import type { ChatMessage } from '../types/chat';

const MEDIA_PATTERNS = [
  /<media omitted>/i,
  /media omitted/i,
  /image omitted/i,
  /video omitted/i,
  /audio omitted/i,
  /sticker omitted/i,
  /gif omitted/i,
  /document omitted/i,
  /contact card omitted/i,
  /medya dahil edilmedi/i,
  /görüntü dahil edilmedi/i,
  /video dahil edilmedi/i,
  /ses dahil edilmedi/i,
  /çıkartma dahil edilmedi/i,
  /multimedia omitido/i,
  /imagen omitida/i,
  /mídia oculta/i,
  /arquivo de mídia oculto/i,
  /imagem ocultada/i,
  /médias omis/i,
  /image absente/i,
  /medien ausgeschlossen/i,
  /bild weggelassen/i,
  /تم استبعاد الوسائط/i,
  /الصورة مستبعدة/i,
  /\.(jpg|jpeg|png|webp|mp4|opus|pdf|vcf)\s*\(file attached\)/i,
  /\.(jpg|jpeg|png|webp|mp4|opus|pdf|vcf)\s*\(dosya eklendi\)/i,
  /<attached:/i,
];

const SYSTEM_MESSAGE_PATTERNS = [
  /messages and calls are end-to-end encrypted/i,
  /mesajlar ve aramalar uçtan uca şifrelidir/i,
  /los mensajes y las llamadas están cifrados/i,
  /as mensagens e ligações são protegidas com a criptografia/i,
  /nachrichten und anrufe sind ende-zu-ende-verschlüsselt/i,
  /les messages et les appels sont chiffrés de bout en bout/i,
  /الرسائل والمكالمات مشفرة تمامًا بين الطرفين/i,
  /this message was deleted/i,
  /you deleted this message/i,
  /bu mesaj silindi/i,
  /este mensaje fue eliminado/i,
  /mensagem apagada/i,
  /diese nachricht wurde gelöscht/i,
  /ce message a été supprimé/i,
  /تم حذف هذه الرسالة/i,
  /missed (voice|video) call/i,
  /cevapsız (sesli|görüntülü) arama/i,
  /your security code with .* changed/i,
  /güvenlik kodunuz değişti/i,
  /created group/i,
  /grubu oluşturdu/i,
  /added you/i,
  /changed the subject/i,
  /changed this group's icon/i,
  /null$/i,
];

// Matches both iOS `[date, time] Sender: Msg` and Android `date, time - Sender: Msg`
// Also handles French `à`, German `.`, Arabic AM/PM, narrow no-break spaces, seconds optional
const LINE_REGEX =
  /^\[?(\d{1,4})[./-](\d{1,2})[./-](\d{2,4})[\s,]*(?:à\s*)?(\d{1,2}):(\d{2})(?::(\d{2}))?(?:\s*([AaPp]\.?\s?[Mm]\.?|ÖÖ|ÖS|ص|م))?\]?(?:\s*[-–—]\s*|\s+)([^:]+?):\s(.*)$/;

interface RawLine {
  p1: number;
  p2: number;
  p3: number;
  hour: number;
  minute: number;
  second: number;
  meridiem?: string;
  sender: string;
  text: string;
}

function cleanLine(line: string): string {
  return line
    .replace(/[\u200e\u200f\u202a-\u202e\ufeff]/g, '')
    .replace(/[\u202f\u00a0]/g, ' ')
    .trimEnd();
}

function normalizeYear(y: number): number {
  if (y < 100) {
    return y >= 70 ? 1900 + y : 2000 + y;
  }
  return y;
}

function normalizeHour(hour: number, meridiem?: string): number {
  if (!meridiem) return hour;
  const m = meridiem.replace(/[\s.]/g, '').toLowerCase();
  const isPM = m === 'pm' || m === 'ös' || m === 'م';
  const isAM = m === 'am' || m === 'öö' || m === 'ص';
  if (isPM && hour < 12) return hour + 12;
  if (isAM && hour === 12) return 0;
  return hour;
}

function detectDateOrder(lines: RawLine[]): 'DMY' | 'MDY' | 'YMD' {
  if (lines.length === 0) return 'DMY';

  // If first number is 4 digits (e.g. 2026-03-15)
  if (lines[0].p1 > 1000) return 'YMD';

  let dmyVotes = 0;
  let mdyVotes = 0;

  for (let i = 0; i < Math.min(lines.length, 3000); i++) {
    const { p1, p2 } = lines[i];
    if (p1 > 12 && p2 <= 12) dmyVotes++;
    if (p2 > 12 && p1 <= 12) mdyVotes++;
  }

  if (dmyVotes > mdyVotes) return 'DMY';
  if (mdyVotes > dmyVotes) return 'MDY';

  // Fallback: check monotonicity (dates in WhatsApp exports are chronological)
  let dmyTransitions = 0;
  let mdyTransitions = 0;
  for (let i = 1; i < Math.min(lines.length, 1000); i++) {
    const prev = lines[i - 1];
    const curr = lines[i];
    if (prev.p3 === curr.p3) {
      if (curr.p2 < prev.p2) dmyTransitions++;
      if (curr.p1 < prev.p1) mdyTransitions++;
    }
  }

  return mdyTransitions < dmyTransitions ? 'MDY' : 'DMY';
}

function isMediaText(text: string): boolean {
  const t = text.trim();
  return MEDIA_PATTERNS.some((rx) => rx.test(t));
}

function isSystemText(text: string): boolean {
  const t = text.trim();
  if (!t) return true;
  return SYSTEM_MESSAGE_PATTERNS.some((rx) => rx.test(t));
}

export function parseWhatsAppText(rawContent: string): ChatMessage[] {
  const rawLines = rawContent.split(/\r?\n/);
  const parsedRaw: RawLine[] = [];

  for (const line of rawLines) {
    const cleaned = cleanLine(line);
    if (!cleaned) continue;

    const match = cleaned.match(LINE_REGEX);
    if (match) {
      const p1 = parseInt(match[1], 10);
      const p2 = parseInt(match[2], 10);
      const p3 = parseInt(match[3], 10);
      const hour = parseInt(match[4], 10);
      const minute = parseInt(match[5], 10);
      const second = match[6] ? parseInt(match[6], 10) : 0;
      const meridiem = match[7];
      const sender = match[8].trim();
      const text = match[9].trim();

      if (sender && !isSystemText(text)) {
        parsedRaw.push({ p1, p2, p3, hour, minute, second, meridiem, sender, text });
      }
    } else if (parsedRaw.length > 0) {
      // Continuation of multiline message
      const prev = parsedRaw[parsedRaw.length - 1];
      if (!isSystemText(cleaned)) {
        prev.text = `${prev.text}\n${cleaned}`;
      }
    }
  }

  const order = detectDateOrder(parsedRaw);
  const messages: ChatMessage[] = [];

  for (const item of parsedRaw) {
    let year: number;
    let month: number;
    let day: number;

    if (order === 'YMD') {
      year = normalizeYear(item.p1);
      month = item.p2 - 1;
      day = item.p3;
    } else if (order === 'MDY') {
      month = item.p1 - 1;
      day = item.p2;
      year = normalizeYear(item.p3);
    } else {
      day = item.p1;
      month = item.p2 - 1;
      year = normalizeYear(item.p3);
    }

    const hour = normalizeHour(item.hour, item.meridiem);
    const date = new Date(year, month, day, hour, item.minute, item.second);

    if (isNaN(date.getTime())) continue;

    const media = isMediaText(item.text);
    messages.push({
      date,
      sender: item.sender,
      text: media ? '' : item.text,
      isMedia: media,
    });
  }

  // Ensure chronological order
  messages.sort((a, b) => a.date.getTime() - b.date.getTime());
  return messages;
}

export async function extractChatTextFromFile(file: File): Promise<string> {
  const name = file.name.toLowerCase();
  if (name.endsWith('.zip')) {
    const zip = await JSZip.loadAsync(file);
    const txtEntries = Object.values(zip.files).filter(
      (entry) => !entry.dir && entry.name.toLowerCase().endsWith('.txt') && !entry.name.startsWith('__MACOSX')
    );

    if (txtEntries.length === 0) {
      throw new Error('NO_TXT_IN_ZIP');
    }

    // Prefer _chat.txt if present, else pick the largest .txt
    const preferred =
      txtEntries.find((f) => f.name.toLowerCase().endsWith('_chat.txt')) ?? txtEntries[0];
    return await preferred.async('string');
  }

  return await file.text();
}

import type { ArchetypeId, LanguageCode } from '../types/chat';

export interface LanguageOption {
  code: LanguageCode;
  label: string;
  flag: string;
  dir: 'ltr' | 'rtl';
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'en', label: 'English', flag: '🇺🇸', dir: 'ltr' },
  { code: 'tr', label: 'Türkçe', flag: '🇹🇷', dir: 'ltr' },
  { code: 'es', label: 'Español', flag: '🇪🇸', dir: 'ltr' },
  { code: 'pt', label: 'Português', flag: '🇧🇷', dir: 'ltr' },
  { code: 'de', label: 'Deutsch', flag: '🇩🇪', dir: 'ltr' },
  { code: 'fr', label: 'Français', flag: '🇫🇷', dir: 'ltr' },
  { code: 'ar', label: 'العربية', flag: '🇸🇦', dir: 'rtl' },
];

export interface TranslationDict {
  badge2026: string;
  localBadge: string;
  heroTitleStart: string;
  heroTitleAccent: string;
  heroSubtitle: string;
  uploadTitle: string;
  uploadSubtitle: string;
  uploadButton: string;
  tryDemoButton: string;
  privacyPill: string;
  privacyNote: string;
  howToTitle: string;
  iosTab: string;
  androidTab: string;
  iosSteps: string[];
  androidSteps: string[];
  featuresTitle: string;
  features: { title: string; desc: string }[];
  // Results Dashboard
  newChatBtn: string;
  yearAll: string;
  demoBanner: string;
  proBadge: string;
  unlockAllBtn: string;
  unlockedBadge: string;
  downloadStory: string;
  downloading: string;
  shareStory: string;
  lockedTitle: string;
  lockedDesc: string;
  unlockNow: string;
  storyModeHint: string;
  // Card titles & labels
  cardOverviewTag: string;
  cardOverviewTitle: string;
  totalMessages: string;
  totalWords: string;
  activeDays: string;
  longestStreak: string;
  daysUnit: string;
  whoTalkedMore: string;
  cardEmojisTag: string;
  cardEmojisTitle: string;
  busiestDayLabel: string;
  messagesUnit: string;
  topEmojisLabel: string;
  cardArchetypeTag: string;
  cardArchetypeTitle: string;
  vibeScoreLabel: string;
  cardReplyTag: string;
  cardReplyTitle: string;
  medianReplyLabel: string;
  minUnit: string;
  fasterReplier: string;
  longestSilenceLabel: string;
  hoursUnit: string;
  brokenBy: string;
  whoStartsFirst: string;
  doubleTexterLabel: string;
  cardVibeTag: string;
  cardVibeTitle: string;
  affectionLabel: string;
  apologiesLabel: string;
  laughsLabel: string;
  cardRhythmTag: string;
  cardRhythmTitle: string;
  monthlyActivity: string;
  peakHourLabel: string;
  nightOwlLabel: string;
  cardWordsTag: string;
  cardWordsTitle: string;
  signatureWords: string;
  wordsPerMsgUnit: string;
  cardScorecardTag: string;
  cardScorecardTitle: string;
  topEmojiLabel: string;
  watermarkText: string;
  monthsShort: string[];
  archetypes: Record<ArchetypeId, { name: string; emoji: string; desc: string }>;
  // Paywall modal
  paywallBadge: string;
  paywallTitle: string;
  paywallSubtitle: string;
  paywallPerks: string[];
  oneTimePayment: string;
  paywallCta: string;
  haveCodeLabel: string;
  codePlaceholder: string;
  applyCodeBtn: string;
  invalidCodeErr: string;
  ownerPreviewBtn: string;
  ownerPreviewHint: string;
  // Errors
  parseError: string;
  noTxtInZip: string;
  footerPrivacy: string;
}

const en: TranslationDict = {
  badge2026: '2026 EDITION • 100% PRIVATE',
  localBadge: '100% Local',
  heroTitleStart: 'Your WhatsApp ',
  heroTitleAccent: '2026 Wrapped',
  heroSubtitle:
    'Find out who replies faster, who apologizes more, your midnight chat peaks, and turn your year into viral Instagram & TikTok Story cards — in 2 seconds.',
  uploadTitle: 'Drop your WhatsApp export here',
  uploadSubtitle: 'Supports .txt or .zip exports from iPhone & Android',
  uploadButton: 'Choose Chat File',
  tryDemoButton: 'Try Live Demo Chat',
  privacyPill: 'Zero Server Uploads — Runs 100% in Your Browser',
  privacyNote: 'Your messages never leave your device. Works completely offline.',
  howToTitle: 'How to export your WhatsApp chat in 10 seconds',
  iosTab: 'iPhone (iOS)',
  androidTab: 'Android',
  iosSteps: [
    'Open the chat in WhatsApp and tap the contact or group name at the top.',
    'Scroll down and tap "Export Chat" → choose "Without Media".',
    'Save to Files and upload the .zip or .txt file right here.',
  ],
  androidSteps: [
    'Open the chat in WhatsApp and tap the ⋮ menu in the top right.',
    'Tap "More" → "Export chat" → select "Without media".',
    'Save to your device and upload the .txt or .zip file here.',
  ],
  featuresTitle: '8 Viral Story Cards Included',
  features: [
    { title: 'Reply Speed & Ghosting', desc: 'See exact median reply times and your longest silence.' },
    { title: 'Apology & Love Counter', desc: 'Who said "sorry", "love you", and laughed the most.' },
    { title: '2026 Chat Archetype', desc: 'Get your custom duo badge & compatibility vibe score.' },
    { title: '9:16 Story PNG Export', desc: 'Download crisp cards ready for Instagram & TikTok.' },
  ],
  newChatBtn: 'Analyze Another Chat',
  yearAll: 'All Time',
  demoBanner: 'Demo Mode — Upload your own WhatsApp export anytime for real results.',
  proBadge: 'PRO',
  unlockAllBtn: 'Unlock All 8 Story Cards',
  unlockedBadge: 'PRO UNLOCKED',
  downloadStory: 'Save 9:16 Story PNG',
  downloading: 'Rendering...',
  shareStory: 'Share',
  lockedTitle: 'Unlock Full 2026 Wrapped',
  lockedDesc: 'Reveal reply speeds, apology battle, monthly chart, top words & watermark-free 9:16 exports.',
  unlockNow: 'Unlock Now',
  storyModeHint: 'Swipe or click any card to save as a 9:16 Story PNG',
  cardOverviewTag: '01 • THE BIG PICTURE',
  cardOverviewTitle: 'Our Year in Messages',
  totalMessages: 'Total Messages',
  totalWords: 'Words Written',
  activeDays: 'Active Days',
  longestStreak: 'Best Streak',
  daysUnit: 'days',
  whoTalkedMore: 'Message Split',
  cardEmojisTag: '02 • EMOJI & PEAK DAY',
  cardEmojisTitle: 'Most Used Emojis',
  busiestDayLabel: 'Busiest Day of the Year',
  messagesUnit: 'msgs',
  topEmojisLabel: 'Top Chat Emojis',
  cardArchetypeTag: '03 • CHAT PERSONALITY',
  cardArchetypeTitle: 'Your 2026 Archetype',
  vibeScoreLabel: 'Chat Vibe Score',
  cardReplyTag: '04 • SPEED & GHOSTING',
  cardReplyTitle: 'Who Replies Faster?',
  medianReplyLabel: 'Median Reply Time',
  minUnit: 'min',
  fasterReplier: 'Fastest Responder',
  longestSilenceLabel: 'Longest Silence',
  hoursUnit: 'hrs',
  brokenBy: 'Broken by',
  whoStartsFirst: 'Starts Convos',
  doubleTexterLabel: 'Double-Texts (3+)',
  cardVibeTag: '05 • EMOTION TRACKER',
  cardVibeTitle: 'Love, Sorry & Laughs',
  affectionLabel: 'Affection & Love',
  apologiesLabel: 'Apologies Said',
  laughsLabel: 'Laugh Moments',
  cardRhythmTag: '06 • TIME & RHYTHM',
  cardRhythmTitle: 'Your Chat Clock',
  monthlyActivity: 'Monthly Pulse',
  peakHourLabel: 'Peak Hour',
  nightOwlLabel: 'After-Midnight Chats',
  cardWordsTag: '07 • VOCABULARY',
  cardWordsTitle: 'Signature Words',
  signatureWords: 'Most Repeated Words',
  wordsPerMsgUnit: 'w/msg',
  cardScorecardTag: '08 • FINAL SUMMARY',
  cardScorecardTitle: '2026 Official Receipt',
  topEmojiLabel: 'Top Emoji',
  watermarkText: 'Made with chatwrapped.app',
  monthsShort: ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'],
  archetypes: {
    midnight_philosophers: {
      name: 'Midnight Philosophers',
      emoji: '🌙',
      desc: 'Your deepest talks happen when everyone else is asleep.',
    },
    rapid_fire: {
      name: 'Rapid-Fire Soulmates',
      emoji: '⚡',
      desc: 'Blink and there are 12 new messages. Zero hesitation.',
    },
    novelists: {
      name: 'Paragraph Novelists',
      emoji: '📖',
      desc: 'Why send one line when you can write a full chapter?',
    },
    emoji_telepaths: {
      name: 'Emoji Telepaths',
      emoji: '🎭',
      desc: 'Half your conversations need zero words at all.',
    },
    double_texters: {
      name: 'Double-Text Royalty',
      emoji: '👑',
      desc: 'One thought = seven separate bubbles in 10 seconds.',
    },
    hopeless_romantics: {
      name: 'Hopeless Romantics',
      emoji: '💘',
      desc: 'Pure warmth, endless hearts, and main-character energy.',
    },
    comedy_duo: {
      name: 'Certified Comedy Duo',
      emoji: '😂',
      desc: '90% inside jokes, memes, and laughing at 1am.',
    },
    steady_souls: {
      name: 'Ride-or-Die Classics',
      emoji: '✨',
      desc: 'Consistent, balanced, and always showing up for each other.',
    },
  },
  paywallBadge: 'LIMITED 2026 LAUNCH OFFER',
  paywallTitle: 'Unlock Your Complete 2026 Wrapped',
  paywallSubtitle: 'One-time payment. No subscription. Instant unlock for unlimited chats.',
  paywallPerks: [
    'Reply Speed, Ghosting & Double-Text Breakdown',
    'Love, Apologies & Laughs Head-to-Head Battle',
    '12-Month Pulse Graph, Night Owl Score & Top Words',
    'Watermark-Free HD 9:16 Instagram & TikTok Story PNGs',
  ],
  oneTimePayment: 'One-time payment • Instant access',
  paywallCta: 'Unlock Pro Now',
  haveCodeLabel: 'Already bought? Enter unlock code:',
  codePlaceholder: 'e.g. CW2026PRO',
  applyCodeBtn: 'Apply',
  invalidCodeErr: 'Invalid code. Check your receipt email.',
  ownerPreviewBtn: 'Test Mode: Preview Unlocked Pro Cards',
  ownerPreviewHint: 'Owner preview toggle (disable in src/config/monetization.ts before launch)',
  parseError: 'Could not find valid WhatsApp messages in this file. Please export "Without Media" from WhatsApp.',
  noTxtInZip: 'No .txt chat file was found inside this .zip archive.',
  footerPrivacy: '100% client-side • No chat data is ever sent to any server • Not affiliated with WhatsApp LLC',
};

const tr: TranslationDict = {
  badge2026: '2026 ÖZEL SÜRÜMÜ • %100 GİZLİ',
  localBadge: '%100 Cihazda',
  heroTitleStart: 'WhatsApp Sohbetinin ',
  heroTitleAccent: '2026 Özeti',
  heroSubtitle:
    'Kim daha hızlı dönüyor, kim daha çok özür diliyor, gece yarısı sohbet rekorunuz ne? 2 saniyede Instagram & TikTok Story kartlarına dönüştür.',
  uploadTitle: 'WhatsApp sohbet dosyanı buraya bırak',
  uploadSubtitle: 'iPhone ve Android’den alınan .txt veya .zip dosyalarını destekler',
  uploadButton: 'Sohbet Dosyası Seç',
  tryDemoButton: 'Canlı Demo Sohbeti Dene',
  privacyPill: 'Sunucuya Yüklenmez — %100 Tarayıcında Çalışır',
  privacyNote: 'Mesajların cihazından asla çıkmaz. İnternetsiz bile çalışır.',
  howToTitle: 'WhatsApp sohbetini 10 saniyede nasıl dışa aktarırsın?',
  iosTab: 'iPhone (iOS)',
  androidTab: 'Android',
  iosSteps: [
    'WhatsApp’ta sohbeti aç ve üstteki kişi veya grup adına dokun.',
    'Aşağı kaydırıp "Sohbeti Dışa Aktar" → "Medyasız" seçeneğini seç.',
    'Dosyalara kaydet ve oluşan .zip veya .txt dosyasını buraya yükle.',
  ],
  androidSteps: [
    'WhatsApp’ta sohbeti aç ve sağ üstteki ⋮ menüsüne dokun.',
    '"Diğer" → "Sohbeti dışa aktar" → "Medyasız" seçeneğini seç.',
    'Cihaza kaydet ve .txt veya .zip dosyasını buraya yükle.',
  ],
  featuresTitle: '8 Viral Story Kartı Bir Arada',
  features: [
    { title: 'Cevap Hızı & Ghosting', desc: 'Ortalama dönüş süreleri ve en uzun sessizlik rekoru.' },
    { title: 'Özür & Sevgi Sayacı', desc: 'Kim daha çok "özür dilerim", "aşkım" dedi ve güldü?' },
    { title: '2026 Sohbet Arketipi', desc: 'İlişkinize özel rozet ve sohbet uyum skoru.' },
    { title: '9:16 Story PNG İndir', desc: 'Instagram ve TikTok için hazır yüksek kalite kartlar.' },
  ],
  newChatBtn: 'Başka Sohbet Analiz Et',
  yearAll: 'Tüm Zamanlar',
  demoBanner: 'Demo Modu — Kendi gerçek sonuçların için WhatsApp dosyanı yükleyebilirsin.',
  proBadge: 'PRO',
  unlockAllBtn: 'Tüm 8 Story Kartını Aç',
  unlockedBadge: 'PRO AKTİF',
  downloadStory: '9:16 Story İndir',
  downloading: 'Hazırlanıyor...',
  shareStory: 'Paylaş',
  lockedTitle: 'Tam 2026 Özetini Aç',
  lockedDesc: 'Cevap hızı, özür/sevgi düellosu, aylık grafik, favori kelimeler ve filigransız HD Story indirme.',
  unlockNow: 'Kilidi Aç',
  storyModeHint: 'Her kartı tek tıkla 9:16 Instagram Story PNG olarak indir',
  cardOverviewTag: '01 • BÜYÜK RESİM',
  cardOverviewTitle: 'Mesajlarla 2026 Yılımız',
  totalMessages: 'Toplam Mesaj',
  totalWords: 'Yazılan Kelime',
  activeDays: 'Aktif Gün',
  longestStreak: 'En Uzun Seri',
  daysUnit: 'gün',
  whoTalkedMore: 'Kim Daha Çok Yazdı?',
  cardEmojisTag: '02 • EMOJİ & REKOR GÜN',
  cardEmojisTitle: 'En Çok Kullanılan Emojiler',
  busiestDayLabel: 'Yılın En Yoğun Günü',
  messagesUnit: 'mesaj',
  topEmojisLabel: 'Sohbetin Favori Emojileri',
  cardArchetypeTag: '03 • SOHBET KİŞİLİĞİ',
  cardArchetypeTitle: '2026 Arketipiniz',
  vibeScoreLabel: 'Sohbet Uyum Skoru',
  cardReplyTag: '04 • HIZ & GHOSTİNG',
  cardReplyTitle: 'Kim Daha Hızlı Dönüyor?',
  medianReplyLabel: 'Medyan Cevap Süresi',
  minUnit: 'dk',
  fasterReplier: 'En Hızlı Cevaplayan',
  longestSilenceLabel: 'En Uzun Sessizlik',
  hoursUnit: 'saat',
  brokenBy: 'Sessizliği bozan',
  whoStartsFirst: 'Sohbet Başlatma',
  doubleTexterLabel: 'Üst Üste Mesaj (3+)',
  cardVibeTag: '05 • DUYGU SAYACI',
  cardVibeTitle: 'Sevgi, Özür & Kahkaha',
  affectionLabel: 'Sevgi & Aşk',
  apologiesLabel: 'Özür Dilenen',
  laughsLabel: 'Kahkaha Anı',
  cardRhythmTag: '06 • ZAMAN & RİTİM',
  cardRhythmTitle: 'Sohbet Saatiniz',
  monthlyActivity: 'Aylık Yoğunluk',
  peakHourLabel: 'Zirve Saati',
  nightOwlLabel: 'Gece Yarısı Sohbeti',
  cardWordsTag: '07 • KELİME HAZNESİ',
  cardWordsTitle: 'İmza Kelimeleriniz',
  signatureWords: 'En Çok Tekrarlananlar',
  wordsPerMsgUnit: 'kelime/msj',
  cardScorecardTag: '08 • RESMİ KARNE',
  cardScorecardTitle: '2026 Sohbet Fişi',
  topEmojiLabel: 'Favori Emoji',
  watermarkText: 'chatwrapped.app ile oluşturuldu',
  monthsShort: ['O', 'Ş', 'M', 'N', 'M', 'H', 'T', 'A', 'E', 'E', 'K', 'A'],
  archetypes: {
    midnight_philosophers: {
      name: 'Gece Yarısı Filozofları',
      emoji: '🌙',
      desc: 'Herkes uyurken sizin en derin sohbetleriniz başlıyor.',
    },
    rapid_fire: {
      name: 'Işık Hızında İkili',
      emoji: '⚡',
      desc: 'Göz kırpana kadar 12 yeni mesaj. Beklemek yok.',
    },
    novelists: {
      name: 'Paragraf Yazarları',
      emoji: '📖',
      desc: 'Tek satır yetmez, her mesaj adeta bir roman bölümü.',
    },
    emoji_telepaths: {
      name: 'Emoji Telepatları',
      emoji: '🎭',
      desc: 'Kelimelere gerek kalmadan sadece emojilerle anlaşıyorsunuz.',
    },
    double_texters: {
      name: 'Üst Üste Mesaj Krallığı',
      emoji: '👑',
      desc: 'Tek bir cümleyi 10 saniyede 7 ayrı baloncukla atma sanatı.',
    },
    hopeless_romantics: {
      name: 'Umutsuz Romantikler',
      emoji: '💘',
      desc: 'Kalpler, güzel sözler ve saf sevgi dolu bir yıl.',
    },
    comedy_duo: {
      name: 'Tescilli Komedi İkilisi',
      emoji: '😂',
      desc: '%90 özel espriler, randomlar ve gece 1 kahkahaları.',
    },
    steady_souls: {
      name: 'Dengeli & Sadık Ruhlar',
      emoji: '✨',
      desc: 'İstikrarlı, uyumlu ve her zaman birbirinin yanında.',
    },
  },
  paywallBadge: '2026 LANSMAN FIRSATI',
  paywallTitle: 'Tüm 2026 Özetinin Kilidini Aç',
  paywallSubtitle: 'Tek seferlik ödeme. Abonelik yok. Sınırsız sohbet analizi.',
  paywallPerks: [
    'Cevap Hızı, Ghosting ve Üst Üste Mesaj Analizi',
    'Sevgi, Özür ve Kahkaha Karşılaştırması',
    '12 Aylık Grafik, Gece Kuşu Skoru ve Favori Kelimeler',
    'Filigransız HD 9:16 Instagram & TikTok Story İndirme',
  ],
  oneTimePayment: 'Tek seferlik ödeme • Anında aktif',
  paywallCta: 'Hemen Pro Kilidini Aç',
  haveCodeLabel: 'Satın aldın mı? Açma kodunu gir:',
  codePlaceholder: 'Örn. CW2026PRO',
  applyCodeBtn: 'Uygula',
  invalidCodeErr: 'Geçersiz kod. Fatura/onay kodunu kontrol et.',
  ownerPreviewBtn: 'Test Modu: Pro Kartları Önizle',
  ownerPreviewHint: 'Sahip test butonu (yayınlamadan önce src/config/monetization.ts dosyasından kapatılabilir)',
  parseError: 'Bu dosyada geçerli WhatsApp mesajı bulunamadı. Lütfen "Medyasız" olarak dışa aktarın.',
  noTxtInZip: 'Bu .zip arşivinin içinde .txt sohbet dosyası bulunamadı.',
  footerPrivacy: '%100 tarayıcı tabanlı • Hiçbir mesaj sunucuya gönderilmez • WhatsApp LLC ile bağlantısı yoktur',
};

const es: TranslationDict = {
  ...en,
  badge2026: 'EDICIÓN 2026 • 100% PRIVADO',
  heroTitleStart: 'Tu WhatsApp ',
  heroTitleAccent: 'Wrapped 2026',
  heroSubtitle:
    'Descubre quién responde más rápido, quién pide más perdón y convierte tu año en tarjetas virales para Instagram y TikTok en 2 segundos.',
  uploadTitle: 'Suelta aquí tu chat exportado de WhatsApp',
  uploadSubtitle: 'Compatible con archivos .txt o .zip de iPhone y Android',
  uploadButton: 'Elegir archivo de chat',
  tryDemoButton: 'Probar Demo en Vivo',
  privacyPill: 'Sin subir a servidores — 100% en tu navegador',
  privacyNote: 'Tus mensajes nunca salen de tu dispositivo.',
  howToTitle: 'Cómo exportar tu chat de WhatsApp en 10 segundos',
  iosSteps: [
    'Abre el chat en WhatsApp y toca el nombre del contacto o grupo.',
    'Baja y toca "Exportar chat" → elige "Sin archivos multimedia".',
    'Guarda el archivo y sube el .zip o .txt aquí.',
  ],
  androidSteps: [
    'Abre el chat en WhatsApp y toca el menú ⋮ arriba a la derecha.',
    'Toca "Más" → "Exportar chat" → elige "Sin archivos".',
    'Guárdalo y sube el archivo .txt o .zip aquí.',
  ],
  featuresTitle: '8 Tarjetas Virales para Stories',
  newChatBtn: 'Analizar otro chat',
  yearAll: 'Todo el historial',
  demoBanner: 'Modo Demo — Sube tu propio chat de WhatsApp cuando quieras.',
  unlockAllBtn: 'Desbloquear las 8 tarjetas',
  unlockedBadge: 'PRO ACTIVO',
  downloadStory: 'Guardar Story 9:16',
  downloading: 'Creando...',
  shareStory: 'Compartir',
  lockedTitle: 'Desbloquea tu Wrapped 2026 completo',
  lockedDesc: 'Revela velocidad de respuesta, disculpas, gráfica mensual, palabras top y PNG sin marca de agua.',
  unlockNow: 'Desbloquear ahora',
  cardOverviewTitle: 'Nuestro año en mensajes',
  totalMessages: 'Mensajes totales',
  totalWords: 'Palabras escritas',
  activeDays: 'Días activos',
  longestStreak: 'Mejor racha',
  daysUnit: 'días',
  whoTalkedMore: 'Reparto de mensajes',
  cardEmojisTitle: 'Emojis más usados',
  busiestDayLabel: 'Día más activo del año',
  cardArchetypeTitle: 'Tu arquetipo 2026',
  vibeScoreLabel: 'Puntuación de química',
  cardReplyTitle: '¿Quién responde más rápido?',
  medianReplyLabel: 'Tiempo medio de respuesta',
  fasterReplier: 'Más rápido respondiendo',
  longestSilenceLabel: 'Silencio más largo',
  hoursUnit: 'h',
  brokenBy: 'Roto por',
  whoStartsFirst: 'Inicia chats',
  doubleTexterLabel: 'Mensajes seguidos (3+)',
  cardVibeTitle: 'Amor, Perdón y Risas',
  affectionLabel: 'Cariño y amor',
  apologiesLabel: 'Disculpas',
  laughsLabel: 'Risas',
  cardRhythmTitle: 'Tu reloj de chat',
  monthlyActivity: 'Pulso mensual',
  peakHourLabel: 'Hora pico',
  nightOwlLabel: 'Chats de madrugada',
  cardWordsTitle: 'Palabras favoritas',
  cardScorecardTitle: 'Resumen oficial 2026',
  paywallTitle: 'Desbloquea tu Wrapped 2026 completo',
  paywallSubtitle: 'Pago único. Sin suscripción. Acceso inmediato e ilimitado.',
  oneTimePayment: 'Pago único • Acceso inmediato',
  paywallCta: 'Desbloquear Pro ahora',
  haveCodeLabel: '¿Ya compraste? Ingresa tu código:',
  applyCodeBtn: 'Aplicar',
  ownerPreviewBtn: 'Modo prueba: Ver tarjetas Pro',
  monthsShort: ['E', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'],
};

const pt: TranslationDict = {
  ...en,
  badge2026: 'EDIÇÃO 2026 • 100% PRIVADO',
  heroTitleStart: 'Seu WhatsApp ',
  heroTitleAccent: 'Wrapped 2026',
  heroSubtitle:
    'Descubra quem responde mais rápido, quem pede mais desculpa e transforme seu ano em cards virais para Stories do Instagram e TikTok em 2 segundos.',
  uploadTitle: 'Solte aqui o arquivo do seu WhatsApp',
  uploadSubtitle: 'Aceita arquivos .txt ou .zip do iPhone e Android',
  uploadButton: 'Escolher arquivo',
  tryDemoButton: 'Testar Demo ao Vivo',
  privacyPill: 'Sem envio para servidor — 100% no seu navegador',
  privacyNote: 'Suas mensagens nunca saem do seu celular ou computador.',
  howToTitle: 'Como exportar sua conversa em 10 segundos',
  iosSteps: [
    'Abra a conversa no WhatsApp e toque no nome do contato ou grupo.',
    'Role para baixo e toque em "Exportar conversa" → "Sem mídia".',
    'Salve nos Arquivos e envie o .zip ou .txt aqui.',
  ],
  androidSteps: [
    'Abra a conversa no WhatsApp e toque no menu ⋮ no canto superior.',
    'Toque em "Mais" → "Exportar conversa" → "Sem mídia".',
    'Salve e envie o arquivo .txt ou .zip aqui.',
  ],
  featuresTitle: '8 Cards Virais para Stories',
  newChatBtn: 'Analisar outra conversa',
  yearAll: 'Todo período',
  demoBanner: 'Modo Demo — Envie sua própria conversa do WhatsApp quando quiser.',
  unlockAllBtn: 'Desbloquear todos os 8 cards',
  unlockedBadge: 'PRO ATIVO',
  downloadStory: 'Baixar Story 9:16',
  downloading: 'Gerando...',
  shareStory: 'Compartilhar',
  lockedTitle: 'Desbloqueie seu Wrapped 2026 completo',
  lockedDesc: 'Veja tempo de resposta, duelo de desculpas, gráfico mensal, palavras top e exportação sem marca d’água.',
  unlockNow: 'Desbloquear agora',
  cardOverviewTitle: 'Nosso ano em mensagens',
  totalMessages: 'Total de mensagens',
  totalWords: 'Palavras escritas',
  activeDays: 'Dias ativos',
  longestStreak: 'Maior sequência',
  daysUnit: 'dias',
  whoTalkedMore: 'Divisão de mensagens',
  cardEmojisTitle: 'Emojis mais usados',
  busiestDayLabel: 'Dia mais agitado do ano',
  cardArchetypeTitle: 'Seu arquétipo 2026',
  vibeScoreLabel: 'Nota de sintonia',
  cardReplyTitle: 'Quem responde mais rápido?',
  medianReplyLabel: 'Tempo médio de resposta',
  fasterReplier: 'Responde mais rápido',
  longestSilenceLabel: 'Maior silêncio',
  hoursUnit: 'h',
  brokenBy: 'Quebrado por',
  whoStartsFirst: 'Puxa assunto',
  doubleTexterLabel: 'Mensagens seguidas (3+)',
  cardVibeTitle: 'Amor, Desculpas e Risadas',
  affectionLabel: 'Carinho e amor',
  apologiesLabel: 'Desculpas',
  laughsLabel: 'Risadas',
  cardRhythmTitle: 'Ritmo da conversa',
  monthlyActivity: 'Atividade mensal',
  peakHourLabel: 'Horário de pico',
  nightOwlLabel: 'Conversas de madrugada',
  cardWordsTitle: 'Palavras marcantes',
  cardScorecardTitle: 'Resumo oficial 2026',
  paywallTitle: 'Desbloqueie seu Wrapped 2026 completo',
  paywallSubtitle: 'Pagamento único. Sem assinatura. Acesso imediato.',
  oneTimePayment: 'Pagamento único • Acesso imediato',
  paywallCta: 'Desbloquear Pro agora',
  haveCodeLabel: 'Já comprou? Digite seu código:',
  applyCodeBtn: 'Aplicar',
  ownerPreviewBtn: 'Modo teste: Ver cards Pro',
  monthsShort: ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'],
};

const de: TranslationDict = {
  ...en,
  badge2026: '2026 EDITION • 100% PRIVAT',
  heroTitleStart: 'Dein WhatsApp ',
  heroTitleAccent: '2026 Wrapped',
  heroSubtitle:
    'Finde heraus, wer schneller antwortet, wer sich öfter entschuldigt, und verwandle euer Jahr in 2 Sekunden in virale Instagram- & TikTok-Story-Karten.',
  uploadTitle: 'WhatsApp-Chat-Export hier ablegen',
  uploadSubtitle: 'Unterstützt .txt- und .zip-Exporte von iPhone & Android',
  uploadButton: 'Chat-Datei wählen',
  tryDemoButton: 'Live-Demo testen',
  privacyPill: 'Kein Server-Upload — läuft 100% im Browser',
  privacyNote: 'Deine Nachrichten verlassen niemals dein Gerät.',
  howToTitle: 'WhatsApp-Chat in 10 Sekunden exportieren',
  iosSteps: [
    'Öffne den Chat in WhatsApp und tippe oben auf den Namen.',
    'Scrolle nach unten, tippe auf "Chat exportieren" → "Ohne Medien".',
    'Speichere die Datei und lade die .zip- oder .txt-Datei hier hoch.',
  ],
  androidSteps: [
    'Öffne den Chat und tippe oben rechts auf das Menü ⋮.',
    'Tippe auf "Mehr" → "Chat exportieren" → "Ohne Medien".',
    'Speichere die Datei und lade sie hier hoch.',
  ],
  newChatBtn: 'Anderen Chat analysieren',
  yearAll: 'Gesamt',
  demoBanner: 'Demo-Modus — Lade jederzeit deinen eigenen WhatsApp-Export hoch.',
  unlockAllBtn: 'Alle 8 Story-Karten freischalten',
  downloadStory: '9:16 Story speichern',
  shareStory: 'Teilen',
  lockedTitle: 'Komplettes 2026 Wrapped freischalten',
  unlockNow: 'Jetzt freischalten',
  cardOverviewTitle: 'Unser Jahr in Nachrichten',
  totalMessages: 'Nachrichten gesamt',
  totalWords: 'Wörter',
  activeDays: 'Aktive Tage',
  longestStreak: 'Längste Serie',
  daysUnit: 'Tage',
  cardEmojisTitle: 'Top-Emojis',
  busiestDayLabel: 'Aktivster Tag des Jahres',
  cardReplyTitle: 'Wer antwortet schneller?',
  cardVibeTitle: 'Liebe, Sorry & Lacher',
  cardRhythmTitle: 'Euer Chat-Rhythmus',
  cardWordsTitle: 'Lieblingswörter',
  cardScorecardTitle: 'Offizielle 2026 Bilanz',
  paywallTitle: 'Komplettes 2026 Wrapped freischalten',
  oneTimePayment: 'Einmalzahlung • Sofortiger Zugriff',
  paywallCta: 'Jetzt Pro freischalten',
  ownerPreviewBtn: 'Testmodus: Pro-Karten ansehen',
  monthsShort: ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'],
};

const fr: TranslationDict = {
  ...en,
  badge2026: 'ÉDITION 2026 • 100% PRIVÉ',
  heroTitleStart: 'Votre WhatsApp ',
  heroTitleAccent: 'Wrapped 2026',
  heroSubtitle:
    'Découvrez qui répond le plus vite, qui s’excuse le plus, et transformez votre année en cartes virales Instagram & TikTok en 2 secondes.',
  uploadTitle: 'Déposez votre export WhatsApp ici',
  uploadSubtitle: 'Compatible avec les fichiers .txt et .zip iPhone & Android',
  uploadButton: 'Choisir un fichier',
  tryDemoButton: 'Essayer la démo',
  privacyPill: 'Aucun envoi serveur — 100% dans votre navigateur',
  privacyNote: 'Vos messages ne quittent jamais votre appareil.',
  howToTitle: 'Exporter votre discussion WhatsApp en 10 secondes',
  iosSteps: [
    'Ouvrez la discussion WhatsApp et touchez le nom en haut.',
    'Touchez "Exporter la discussion" → "Sans média".',
    'Enregistrez et importez le fichier .zip ou .txt ici.',
  ],
  androidSteps: [
    'Ouvrez la discussion et touchez le menu ⋮ en haut à droite.',
    'Touchez "Plus" → "Exporter la discussion" → "Sans média".',
    'Enregistrez et importez le fichier .txt ou .zip ici.',
  ],
  newChatBtn: 'Analyser un autre chat',
  yearAll: 'Tout',
  demoBanner: 'Mode Démo — Importez votre propre export WhatsApp à tout moment.',
  unlockAllBtn: 'Débloquer les 8 cartes Story',
  downloadStory: 'Télécharger Story 9:16',
  shareStory: 'Partager',
  lockedTitle: 'Débloquez votre Wrapped 2026 complet',
  unlockNow: 'Débloquer',
  cardOverviewTitle: 'Notre année en messages',
  totalMessages: 'Total messages',
  totalWords: 'Mots écrits',
  activeDays: 'Jours actifs',
  longestStreak: 'Meilleure série',
  daysUnit: 'jours',
  cardEmojisTitle: 'Emojis favoris',
  busiestDayLabel: 'Jour le plus actif',
  cardReplyTitle: 'Qui répond le plus vite ?',
  cardVibeTitle: 'Amour, Pardon & Rires',
  cardRhythmTitle: 'Votre rythme de chat',
  cardWordsTitle: 'Mots signature',
  cardScorecardTitle: 'Bilan officiel 2026',
  paywallTitle: 'Débloquez votre Wrapped 2026 complet',
  oneTimePayment: 'Paiement unique • Accès instantané',
  paywallCta: 'Débloquer Pro',
  ownerPreviewBtn: 'Mode test : Voir les cartes Pro',
  monthsShort: ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'],
};

const ar: TranslationDict = {
  ...en,
  badge2026: 'إصدار 2026 • خصوصية 100%',
  localBadge: '100% محلي',
  heroTitleStart: 'ملخص واتساب ',
  heroTitleAccent: '2026 Wrapped',
  heroSubtitle:
    'اكتشف من يرد أسرع، من يعتذر أكثر، وحوّل محادثتك السنوية إلى بطاقات ستوري جذابة لإنستغرام وتيك توك في ثانيتين.',
  uploadTitle: 'اسحب ملف محادثة واتساب هنا',
  uploadSubtitle: 'يدعم ملفات .txt و .zip من آيفون وأندرويد',
  uploadButton: 'اختر ملف المحادثة',
  tryDemoButton: 'جرّب المحادثة التجريبية',
  privacyPill: 'لا يتم رفع أي بيانات — يعمل 100% على جهازك',
  privacyNote: 'رسائلك لا تغادر جهازك أبداً وتعمل حتى بدون إنترنت.',
  howToTitle: 'كيف تصدّر محادثة واتساب في 10 ثوانٍ؟',
  iosTab: 'آيفون (iOS)',
  androidTab: 'أندرويد',
  iosSteps: [
    'افتح المحادثة في واتساب واضغط على اسم الشخص أو المجموعة بالأعلى.',
    'انزل للأسفل واضغط "تصدير الدردشة" ثم اختر "بدون وسائط".',
    'احفظ الملف وارفعه هنا بصيغة .zip أو .txt.',
  ],
  androidSteps: [
    'افتح المحادثة واضغط على القائمة ⋮ بالأعلى.',
    'اختر "المزيد" ← "تصدير الدردشة" ← "بدون وسائط".',
    'احفظ الملف وارفعه هنا مباشرة.',
  ],
  featuresTitle: '8 بطاقات ستوري جاهزة للمشاركة',
  features: [
    { title: 'سرعة الرد والصمت', desc: 'اكتشف متوسط وقت الرد وأطول فترة انقطاع.' },
    { title: 'عداد الحب والاعتذار', desc: 'من قال "آسف" و"أحبك" وضحك أكثر؟' },
    { title: 'شخصية محادثتكم 2026', desc: 'احصل على شارة الثنائي ونسبة التوافق.' },
    { title: 'تصدير ستوري PNG 9:16', desc: 'حمّل بطاقات جاهزة لإنستغرام وتيك توك.' },
  ],
  newChatBtn: 'تحليل محادثة أخرى',
  yearAll: 'كل السنوات',
  demoBanner: 'الوضع التجريبي — ارفع ملف واتساب الخاص بك في أي وقت للحصول على نتائجك الحقيقية.',
  unlockAllBtn: 'فتح جميع البطاقات الـ 8',
  unlockedBadge: 'تم تفعيل PRO',
  downloadStory: 'حفظ ستوري 9:16',
  downloading: 'جاري الحفظ...',
  shareStory: 'مشاركة',
  lockedTitle: 'افتح ملخص 2026 الكامل',
  lockedDesc: 'اكشف سرعة الرد، معركة الاعتذار والحب، الرسم الشهري، أكثر الكلمات، وتحميل بدون علامة مائية.',
  unlockNow: 'افتح الآن',
  cardOverviewTitle: 'سنتنا بالرسائل',
  totalMessages: 'إجمالي الرسائل',
  totalWords: 'عدد الكلمات',
  activeDays: 'الأيام النشطة',
  longestStreak: 'أطول سلسلة',
  daysUnit: 'يوم',
  whoTalkedMore: 'توزيع الرسائل',
  cardEmojisTitle: 'أكثر الإيموجي استخداماً',
  busiestDayLabel: 'أكثر يوم تفاعلاً',
  messagesUnit: 'رسالة',
  cardArchetypeTitle: 'شخصية محادثتكم 2026',
  vibeScoreLabel: 'نسبة التوافق',
  cardReplyTitle: 'من يرد أسرع؟',
  medianReplyLabel: 'متوسط سرعة الرد',
  minUnit: 'د',
  fasterReplier: 'الأسرع في الرد',
  longestSilenceLabel: 'أطول فترة صمت',
  hoursUnit: 'ساعة',
  brokenBy: 'كسر الصمت',
  whoStartsFirst: 'يبدأ المحادثة',
  doubleTexterLabel: 'رسائل متتالية (+3)',
  cardVibeTitle: 'الحب، الاعتذار والضحك',
  affectionLabel: 'الحب والمودة',
  apologiesLabel: 'الاعتذارات',
  laughsLabel: 'لحظات الضحك',
  cardRhythmTitle: 'إيقاع المحادثة',
  monthlyActivity: 'النشاط الشهري',
  peakHourLabel: 'ساعة الذروة',
  nightOwlLabel: 'محادثات بعد منتصف الليل',
  cardWordsTitle: 'كلماتكم المميزة',
  cardScorecardTitle: 'التقرير الرسمي 2026',
  paywallTitle: 'افتح ملخص 2026 الكامل',
  paywallSubtitle: 'دفعة واحدة فقط بدون اشتراك. فتح فوري لعدد غير محدود من المحادثات.',
  oneTimePayment: 'دفعة واحدة • فتح فوري',
  paywallCta: 'افتح النسخة الكاملة الآن',
  haveCodeLabel: 'هل اشتريت بالفعل؟ أدخل كود التفعيل:',
  applyCodeBtn: 'تفعيل',
  ownerPreviewBtn: 'وضع الاختبار: معاينة البطاقات المدفوعة',
  wordsPerMsgUnit: 'كلمة/رسالة',
  topEmojiLabel: 'أشهر إيموجي',
  footerPrivacy: 'يعمل 100% على جهازك • لا يتم إرسال أي بيانات لأي خادم • غير تابع لشركة WhatsApp LLC',
  monthsShort: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
};

export const TRANSLATIONS: Record<LanguageCode, TranslationDict> = {
  en,
  tr,
  es,
  pt,
  de,
  fr,
  ar,
};

export function detectBrowserLanguage(): LanguageCode {
  if (typeof navigator === 'undefined') return 'en';
  const raw = (navigator.language || 'en').slice(0, 2).toLowerCase();
  const supported: LanguageCode[] = ['en', 'tr', 'es', 'pt', 'de', 'fr', 'ar'];
  return supported.includes(raw as LanguageCode) ? (raw as LanguageCode) : 'en';
}

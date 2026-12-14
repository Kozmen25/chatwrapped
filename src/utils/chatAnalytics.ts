import type {
  ArchetypeId,
  ChatAnalytics,
  ChatMessage,
  EmojiCount,
  ParticipantStats,
  WordCount,
} from '../types/chat';

// Comprehensive multilingual regex patterns for viral emotional counters
const LOVE_REGEX =
  /\b(love|luv|ily|miss you|babe|baby|honey|darling|sweetheart|soulmate|aşkım|askim|canım|canim|seviyorum|sevgilim|birtanem|hayatım|hayatim|özledim|ozledim|te amo|te quiero|mi amor|cariño|bb|eu te amo|saudade|mozão|ich liebe|schatz|liebling|je t'aime|mon amour|chéri|chérie|حبيبي|حبيبتي|أحبك|احبك|وحشتني)\b|[❤️🩷🧡💛💚💙🩵💜🖤🤍🤎💕💞💓💗💖💘💝🥰😍😘🫶]/giu;

const APOLOGY_REGEX =
  /\b(sorry|sry|apologize|my bad|forgive me|excuse me|özür|ozur|kusura bakma|pardon|affet|üzgünüm|uzgunum|perdón|perdon|lo siento|disculpa|desculpa|foi mal|perdão|sorry|entschuldigung|tut mir leid|verzeih|désolé|desole|pardon|excuse-moi|آسف|آسفة|اسف|معذرة|سامحني)\b|🙏/giu;

const LAUGH_REGEX =
  /\b(haha+|hehe+|hihi+|lmao+|lmfao+|rofl|lol+|xd+|sjsj+|ksks+|ahah+|jaja+|jeje+|kkk+|rsrs+|mdr+|ptdr+|ههه+|هههه+)\b|[😂🤣😹💀😭]/giu;

const EMOJI_REGEX = /\p{Extended_Pictographic}/gu;

// Multilingual stop words (EN, TR, ES, PT, DE, FR, AR)
const STOP_WORDS = new Set([
  // EN
  'the', 'and', 'for', 'that', 'this', 'with', 'you', 'your', 'have', 'from', 'not', 'but',
  'are', 'was', 'were', 'just', 'like', 'what', 'when', 'where', 'how', 'why', 'who', 'can',
  'will', 'would', 'could', 'should', 'dont', "don't", 'cant', "can't", 'did', 'does', 'doing',
  'its', "it's", 'im', "i'm", 'ive', "i've", 'youre', "you're", 'about', 'out', 'all', 'get',
  'got', 'one', 'two', 'now', 'too', 'very', 'really', 'then', 'than', 'there', 'here', 'they',
  'them', 'their', 'our', 'been', 'being', 'also', 'into', 'only', 'some', 'more', 'much',
  'good', 'well', 'yeah', 'yes', 'nah', 'okay', 'know', 'think', 'going', 'want', 'need',
  // TR
  'bir', 've', 'bu', 'da', 'de', 'için', 'icin', 'ama', 'çok', 'cok', 'daha', 'gibi', 'var',
  'yok', 'ben', 'sen', 'biz', 'siz', 'onu', 'bunu', 'bana', 'sana', 'beni', 'seni', 'benim',
  'senin', 'ile', 'kadar', 'sonra', 'önce', 'once', 'zaten', 'yani', 'şey', 'sey', 'diye',
  'olan', 'olarak', 'bile', 'hem', 'hiç', 'hic', 'nasıl', 'nasil', 'neden', 'niye', 'nerede',
  'zaman', 'şimdi', 'simdi', 'evet', 'hayır', 'hayir', 'tamam', 'olur', 'değil', 'degil',
  'falan', 'filan', 'işte', 'iste', 'artık', 'artik', 'bence', 'sanki', 'öyle', 'oyle',
  'böyle', 'boyle', 'oldu', 'olsun', 'diyor', 'dedim', 'dedi', 'miyim', 'misin', 'mısın',
  // ES
  'que', 'los', 'las', 'por', 'para', 'con', 'una', 'uno', 'pero', 'como', 'más', 'mas', 'muy',
  'todo', 'esta', 'este', 'eso', 'esa', 'son', 'del', 'hay', 'sin', 'sobre', 'también', 'tambien',
  'cuando', 'donde', 'porque', 'solo', 'bien', 'aquí', 'aqui', 'tengo', 'estoy', 'eres', 'hola',
  // PT
  'que', 'não', 'nao', 'com', 'uma', 'para', 'por', 'mais', 'como', 'mas', 'foi', 'ser', 'tem',
  'seu', 'sua', 'isso', 'este', 'esta', 'aqui', 'tudo', 'muito', 'bem', 'vou', 'está', 'esta',
  'você', 'voce', 'pra', 'sim', 'também', 'tambem', 'agora', 'então', 'entao', 'quando',
  // DE
  'und', 'der', 'die', 'das', 'ist', 'ich', 'nicht', 'mit', 'auf', 'für', 'fur', 'auch', 'aber',
  'noch', 'wie', 'was', 'ein', 'eine', 'wir', 'ihr', 'sie', 'dem', 'den', 'des', 'von', 'zu',
  'sich', 'war', 'haben', 'hat', 'sind', 'wird', 'kann', 'schon', 'oder', 'dann', 'wenn', 'hier',
  // FR
  'les', 'des', 'est', 'que', 'qui', 'dans', 'pour', 'pas', 'sur', 'avec', 'plus', 'mais',
  'tout', 'fait', 'être', 'etre', 'bien', 'très', 'tres', 'aussi', 'elle', 'nous', 'vous',
  'ils', 'elles', 'cest', "c'est", 'suis', 'sont', 'comme', 'quoi', 'donc', 'alors', 'oui', 'non',
  // AR
  'من', 'في', 'على', 'إلى', 'الى', 'عن', 'مع', 'هذا', 'هذه', 'التي', 'الذي', 'كان', 'كانت',
  'أنا', 'انا', 'انت', 'أنت', 'هو', 'هي', 'نحن', 'هم', 'كل', 'بعد', 'قبل', 'حتى', 'بس', 'يعني',
  'ولا', 'مش', 'ما', 'لا', 'نعم', 'ايه', 'اللي', 'عند', 'عشان', 'علشان',
  // Generic chat noise
  'http', 'https', 'www', 'com', 'org', 'net', 'haha', 'hahaha', 'lmao', 'null', 'omitted',
]);

function formatDateKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getMedian(values: number[]): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
}

function topFromMap<T extends string>(map: Map<T, number>, limit: number): { key: T; count: number }[] {
  return [...map.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([key, count]) => ({ key, count }));
}

export function getAvailableYears(messages: ChatMessage[]): number[] {
  const years = new Set<number>();
  for (const m of messages) {
    const y = m.date.getFullYear();
    if (y >= 2010 && y <= 2030) years.add(y);
  }
  return [...years].sort((a, b) => b - a);
}

export function analyzeChat(
  allMessages: ChatMessage[],
  yearFilter: number | 'all' = 'all'
): ChatAnalytics {
  const messages =
    yearFilter === 'all'
      ? allMessages
      : allMessages.filter((m) => m.date.getFullYear() === yearFilter);

  if (messages.length === 0) {
    throw new Error('NO_MESSAGES');
  }

  const monthlyCounts = new Array<number>(12).fill(0);
  const hourlyCounts = new Array<number>(24).fill(0);
  const dayCounts = new Map<string, { date: Date; count: number }>();
  const globalEmojiMap = new Map<string, number>();

  interface Acc {
    messageCount: number;
    wordCount: number;
    mediaCount: number;
    replyMinutes: number[];
    conversationStarts: number;
    doubleTextCount: number;
    maxConsecutiveMsgs: number;
    loveCount: number;
    apologyCount: number;
    laughCount: number;
    nightOwlMessages: number;
    emojiMap: Map<string, number>;
    wordMap: Map<string, number>;
  }

  const accMap = new Map<string, Acc>();
  const ensureAcc = (sender: string): Acc => {
    let acc = accMap.get(sender);
    if (!acc) {
      acc = {
        messageCount: 0,
        wordCount: 0,
        mediaCount: 0,
        replyMinutes: [],
        conversationStarts: 0,
        doubleTextCount: 0,
        maxConsecutiveMsgs: 1,
        loveCount: 0,
        apologyCount: 0,
        laughCount: 0,
        nightOwlMessages: 0,
        emojiMap: new Map(),
        wordMap: new Map(),
      };
      accMap.set(sender, acc);
    }
    return acc;
  };

  let totalWords = 0;
  let totalMedia = 0;
  let totalNightMessages = 0;

  let prevSender = '';
  let prevTime = 0;
  let currentConsecutive = 0;
  let countedDoubleInRun = false;

  let longestSilenceHours = 0;
  let silenceBreaker = messages[0].sender;
  let silenceDate = messages[0].date;

  for (let i = 0; i < messages.length; i++) {
    const msg = messages[i];
    const acc = ensureAcc(msg.sender);
    const ts = msg.date.getTime();
    const hour = msg.date.getHours();
    const month = msg.date.getMonth();
    const dKey = formatDateKey(msg.date);

    acc.messageCount++;
    monthlyCounts[month]++;
    hourlyCounts[hour]++;

    const existingDay = dayCounts.get(dKey);
    if (existingDay) {
      existingDay.count++;
    } else {
      dayCounts.set(dKey, { date: msg.date, count: 1 });
    }

    if (hour >= 0 && hour < 5) {
      acc.nightOwlMessages++;
      totalNightMessages++;
    }

    if (msg.isMedia) {
      acc.mediaCount++;
      totalMedia++;
    } else if (msg.text) {
      // Love, apology, laugh checks
      const loveMatches = msg.text.match(LOVE_REGEX);
      if (loveMatches) acc.loveCount += loveMatches.length;

      const apologyMatches = msg.text.match(APOLOGY_REGEX);
      if (apologyMatches) acc.apologyCount += apologyMatches.length;

      const laughMatches = msg.text.match(LAUGH_REGEX);
      if (laughMatches) acc.laughCount += laughMatches.length;

      // Emojis
      const emojis = msg.text.match(EMOJI_REGEX);
      if (emojis) {
        for (const em of emojis) {
          acc.emojiMap.set(em, (acc.emojiMap.get(em) ?? 0) + 1);
          globalEmojiMap.set(em, (globalEmojiMap.get(em) ?? 0) + 1);
        }
      }

      // Words
      const cleanedText = msg.text.replace(/https?:\/\/\S+/gi, ' ');
      const words = cleanedText
        .toLowerCase()
        .split(/[^\p{L}\p{N}']+/u)
        .filter((w) => w.length > 0);

      acc.wordCount += words.length;
      totalWords += words.length;

      for (const w of words) {
        if (w.length >= 3 && !STOP_WORDS.has(w) && !/^\d+$/.test(w)) {
          acc.wordMap.set(w, (acc.wordMap.get(w) ?? 0) + 1);
        }
      }
    }

    // Turn-taking, reply speeds, conversation starts, streaks
    if (i === 0) {
      acc.conversationStarts++;
      currentConsecutive = 1;
      countedDoubleInRun = false;
    } else {
      const gapMinutes = Math.max(0, (ts - prevTime) / 60000);
      const gapHours = gapMinutes / 60;

      if (gapHours > longestSilenceHours) {
        longestSilenceHours = gapHours;
        silenceBreaker = msg.sender;
        silenceDate = msg.date;
      }

      if (gapHours >= 4) {
        acc.conversationStarts++;
      }

      if (msg.sender === prevSender) {
        currentConsecutive++;
        if (currentConsecutive > acc.maxConsecutiveMsgs) {
          acc.maxConsecutiveMsgs = currentConsecutive;
        }
        if (currentConsecutive >= 3 && !countedDoubleInRun) {
          acc.doubleTextCount++;
          countedDoubleInRun = true;
        }
      } else {
        // Different sender replied!
        if (gapMinutes <= 720) {
          // Only count replies within 12h so multi-day breaks don't distort reply speed
          acc.replyMinutes.push(gapMinutes);
        }
        currentConsecutive = 1;
        countedDoubleInRun = false;
      }
    }

    prevSender = msg.sender;
    prevTime = ts;
  }

  // Active days & longest consecutive day streak
  const sortedDayKeys = [...dayCounts.keys()].sort();
  let longestStreakDays = sortedDayKeys.length > 0 ? 1 : 0;
  let currentStreak = 1;
  for (let i = 1; i < sortedDayKeys.length; i++) {
    const prev = new Date(sortedDayKeys[i - 1] + 'T00:00:00');
    const curr = new Date(sortedDayKeys[i] + 'T00:00:00');
    const diffDays = Math.round((curr.getTime() - prev.getTime()) / 86400000);
    if (diffDays === 1) {
      currentStreak++;
      if (currentStreak > longestStreakDays) longestStreakDays = currentStreak;
    } else {
      currentStreak = 1;
    }
  }

  // Busiest day
  let busiestDay = { dateKey: sortedDayKeys[0], date: messages[0].date, count: 0 };
  for (const [dateKey, val] of dayCounts.entries()) {
    if (val.count > busiestDay.count) {
      busiestDay = { dateKey, date: val.date, count: val.count };
    }
  }

  // Peak hour
  let peakHour = 0;
  for (let h = 1; h < 24; h++) {
    if (hourlyCounts[h] > hourlyCounts[peakHour]) peakHour = h;
  }

  const totalMessages = messages.length;
  const participants: ParticipantStats[] = [...accMap.entries()]
    .map(([name, acc]) => {
      const avgReply =
        acc.replyMinutes.length > 0
          ? acc.replyMinutes.reduce((s, v) => s + v, 0) / acc.replyMinutes.length
          : 0;
      const topEmojis: EmojiCount[] = topFromMap(acc.emojiMap, 5).map(({ key, count }) => ({
        emoji: key,
        count,
      }));
      const topWords: WordCount[] = topFromMap(acc.wordMap, 6).map(({ key, count }) => ({
        word: key,
        count,
      }));
      return {
        name,
        messageCount: acc.messageCount,
        sharePercent: Math.round((acc.messageCount / totalMessages) * 100),
        wordCount: acc.wordCount,
        avgWordsPerMsg: acc.messageCount > 0 ? Number((acc.wordCount / acc.messageCount).toFixed(1)) : 0,
        mediaCount: acc.mediaCount,
        medianReplyMinutes: Number(getMedian(acc.replyMinutes).toFixed(1)),
        avgReplyMinutes: Number(avgReply.toFixed(1)),
        conversationStarts: acc.conversationStarts,
        doubleTextCount: acc.doubleTextCount,
        maxConsecutiveMsgs: acc.maxConsecutiveMsgs,
        loveCount: acc.loveCount,
        apologyCount: acc.apologyCount,
        laughCount: acc.laughCount,
        nightOwlMessages: acc.nightOwlMessages,
        topEmojis,
        topWords,
      };
    })
    .sort((a, b) => b.messageCount - a.messageCount);

  const topEmojis: EmojiCount[] = topFromMap(globalEmojiMap, 6).map(({ key, count }) => ({
    emoji: key,
    count,
  }));

  const nightOwlPercent = Math.round((totalNightMessages / totalMessages) * 100);
  const avgWordsOverall = totalWords / totalMessages;
  const totalLove = participants.reduce((s, p) => s + p.loveCount, 0);
  const totalLaugh = participants.reduce((s, p) => s + p.laughCount, 0);
  const totalDoubleTexts = participants.reduce((s, p) => s + p.doubleTextCount, 0);
  const totalEmojis = [...globalEmojiMap.values()].reduce((s, v) => s + v, 0);
  const overallMedianReply =
    participants.length > 0
      ? participants.reduce((s, p) => s + p.medianReplyMinutes, 0) / participants.length
      : 10;

  // Determine Archetype dynamically
  let archetype: ArchetypeId = 'steady_souls';
  if (nightOwlPercent >= 22) {
    archetype = 'midnight_philosophers';
  } else if (totalLove / totalMessages >= 0.08) {
    archetype = 'hopeless_romantics';
  } else if (overallMedianReply > 0 && overallMedianReply <= 3.5) {
    archetype = 'rapid_fire';
  } else if (totalLaugh / totalMessages >= 0.1) {
    archetype = 'comedy_duo';
  } else if (avgWordsOverall >= 11) {
    archetype = 'novelists';
  } else if (totalEmojis / totalMessages >= 0.45) {
    archetype = 'emoji_telepaths';
  } else if (totalDoubleTexts / totalMessages >= 0.06) {
    archetype = 'double_texters';
  }

  // Deterministic fun Vibe Score (78-99)
  const balanceFactor =
    participants.length >= 2
      ? 1 - Math.abs(participants[0].sharePercent - participants[1].sharePercent) / 100
      : 0.85;
  const warmthFactor = Math.min(1, (totalLove + totalLaugh) / Math.max(20, totalMessages * 0.15));
  const streakFactor = Math.min(1, longestStreakDays / 30);
  const vibeScore = Math.min(
    99,
    Math.max(78, Math.round(78 + balanceFactor * 9 + warmthFactor * 7 + streakFactor * 5))
  );

  return {
    yearLabel: yearFilter === 'all' ? 'All Time' : String(yearFilter),
    totalMessages,
    totalWords,
    totalMedia,
    activeDays: sortedDayKeys.length,
    longestStreakDays,
    firstMessageDate: messages[0].date,
    lastMessageDate: messages[messages.length - 1].date,
    isGroupChat: participants.length > 2,
    participants,
    busiestDay,
    monthlyCounts,
    hourlyCounts,
    peakHour,
    nightOwlPercent,
    topEmojis,
    longestSilence: {
      hours: Math.round(longestSilenceHours),
      breaker: silenceBreaker,
      date: silenceDate,
    },
    archetype,
    vibeScore,
  };
}

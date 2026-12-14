export type LanguageCode = 'en' | 'tr' | 'es' | 'pt' | 'de' | 'fr' | 'ar';

export interface ChatMessage {
  date: Date;
  sender: string;
  text: string;
  isMedia: boolean;
}

export interface EmojiCount {
  emoji: string;
  count: number;
}

export interface WordCount {
  word: string;
  count: number;
}

export interface ParticipantStats {
  name: string;
  messageCount: number;
  sharePercent: number;
  wordCount: number;
  avgWordsPerMsg: number;
  mediaCount: number;
  medianReplyMinutes: number;
  avgReplyMinutes: number;
  conversationStarts: number;
  doubleTextCount: number;
  maxConsecutiveMsgs: number;
  loveCount: number;
  apologyCount: number;
  laughCount: number;
  nightOwlMessages: number;
  topEmojis: EmojiCount[];
  topWords: WordCount[];
}

export type ArchetypeId =
  | 'midnight_philosophers'
  | 'rapid_fire'
  | 'novelists'
  | 'emoji_telepaths'
  | 'double_texters'
  | 'hopeless_romantics'
  | 'comedy_duo'
  | 'steady_souls';

export interface ChatAnalytics {
  yearLabel: string;
  totalMessages: number;
  totalWords: number;
  totalMedia: number;
  activeDays: number;
  longestStreakDays: number;
  firstMessageDate: Date;
  lastMessageDate: Date;
  isGroupChat: boolean;
  participants: ParticipantStats[];
  busiestDay: {
    dateKey: string;
    date: Date;
    count: number;
  };
  monthlyCounts: number[]; // length 12
  hourlyCounts: number[]; // length 24
  peakHour: number;
  nightOwlPercent: number;
  topEmojis: EmojiCount[];
  longestSilence: {
    hours: number;
    breaker: string;
    date: Date;
  };
  archetype: ArchetypeId;
  vibeScore: number; // 75-99
}

export type CardId =
  | 'overview'
  | 'emojis'
  | 'archetype'
  | 'reply_speed'
  | 'vibe_tracker'
  | 'rhythm'
  | 'words'
  | 'scorecard';

import React from 'react';
import { ArrowLeft, Sparkles, LockOpen, Calendar, Info } from 'lucide-react';
import type { CardId, ChatAnalytics, LanguageCode } from '../types/chat';
import type { TranslationDict } from '../i18n/translations';
import { REGIONAL_PRICING } from '../config/monetization';
import { StoryCard } from './StoryCard';

interface ResultsDashboardProps {
  analytics: ChatAnalytics;
  availableYears: number[];
  selectedYear: number | 'all';
  onSelectYear: (y: number | 'all') => void;
  lang: LanguageCode;
  t: TranslationDict;
  isDemo: boolean;
  isUnlocked: boolean;
  onOpenPaywall: () => void;
  onReset: () => void;
}

const CARDS: { id: CardId; isPro: boolean }[] = [
  { id: 'overview', isPro: false },
  { id: 'emojis', isPro: false },
  { id: 'archetype', isPro: false },
  { id: 'reply_speed', isPro: true },
  { id: 'vibe_tracker', isPro: true },
  { id: 'rhythm', isPro: true },
  { id: 'words', isPro: true },
  { id: 'scorecard', isPro: true },
];

export const ResultsDashboard: React.FC<ResultsDashboardProps> = ({
  analytics,
  availableYears,
  selectedYear,
  onSelectYear,
  lang,
  t,
  isDemo,
  isUnlocked,
  onOpenPaywall,
  onReset,
}) => {
  const price = REGIONAL_PRICING[lang] ?? REGIONAL_PRICING.en;

  return (
    <main className="mx-auto max-w-6xl px-4 pb-24 pt-8 sm:px-6">
      {/* Demo Notice Banner */}
      {isDemo && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-400/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">
          <div className="flex items-center gap-2.5">
            <Info className="h-4 w-4 shrink-0 text-amber-300" />
            <span>{t.demoBanner}</span>
          </div>
          <button
            type="button"
            onClick={onReset}
            className="rounded-lg bg-amber-400/20 px-3 py-1 text-xs font-bold text-amber-200 transition hover:bg-amber-400/30 cursor-pointer"
          >
            {t.uploadButton}
          </button>
        </div>
      )}

      {/* Top Action & Year Filter Bar */}
      <div className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/[0.04] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/15 cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {t.newChatBtn}
          </button>

          {/* Year Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            <Calendar className="h-4 w-4 shrink-0 text-slate-400" />
            <button
              type="button"
              onClick={() => onSelectYear('all')}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                selectedYear === 'all'
                  ? 'bg-white text-black'
                  : 'bg-white/5 text-slate-300 hover:bg-white/15'
              }`}
            >
              {t.yearAll}
            </button>
            {availableYears.slice(0, 5).map((y) => (
              <button
                key={y}
                type="button"
                onClick={() => onSelectYear(y)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                  selectedYear === y
                    ? 'bg-gradient-to-r from-emerald-400 to-fuchsia-500 text-white'
                    : 'bg-white/5 text-slate-300 hover:bg-white/15'
                }`}
              >
                {y}
              </button>
            ))}
          </div>
        </div>

        {/* Unlock CTA */}
        {!isUnlocked ? (
          <button
            type="button"
            onClick={onOpenPaywall}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 via-fuchsia-500 to-violet-500 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-fuchsia-500/25 transition hover:brightness-110 cursor-pointer"
          >
            <LockOpen className="h-4 w-4" />
            <span>
              {t.unlockAllBtn} ({price.display})
            </span>
          </button>
        ) : (
          <div className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-4 py-2 text-xs font-bold text-emerald-300">
            <Sparkles className="h-4 w-4" />
            {t.unlockedBadge}
          </div>
        )}
      </div>

      <p className="mt-5 text-center text-xs font-medium text-slate-400">{t.storyModeHint}</p>

      {/* 8 Story Cards Grid */}
      <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {CARDS.map((card) => (
          <StoryCard
            key={card.id}
            cardId={card.id}
            analytics={analytics}
            lang={lang}
            t={t}
            isProCard={card.isPro}
            isUnlocked={isUnlocked}
            onRequestUnlock={onOpenPaywall}
          />
        ))}
      </div>
    </main>
  );
};

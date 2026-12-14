import React, { useRef, useState } from 'react';
import { toPng } from 'html-to-image';
import { Download, Lock, Share2, Sparkles, Check } from 'lucide-react';
import type { CardId, ChatAnalytics, LanguageCode } from '../types/chat';
import type { TranslationDict } from '../i18n/translations';
import { BRAND_CONFIG } from '../config/monetization';

interface StoryCardProps {
  cardId: CardId;
  analytics: ChatAnalytics;
  lang: LanguageCode;
  t: TranslationDict;
  isProCard: boolean;
  isUnlocked: boolean;
  onRequestUnlock: () => void;
}

const CARD_THEMES: Record<CardId, string> = {
  overview: 'from-[#1a1040] via-[#4c1570] to-[#113d42]',
  emojis: 'from-[#521226] via-[#a31c4c] to-[#d95b26]',
  archetype: 'from-[#082f2c] via-[#0c5c4c] to-[#182252]',
  reply_speed: 'from-[#071f42] via-[#0d4d82] to-[#087f8c]',
  vibe_tracker: 'from-[#420c2c] via-[#8f184e] to-[#4f1759]',
  rhythm: 'from-[#190c3d] via-[#3d1778] to-[#11424a]',
  words: 'from-[#0e2e1e] via-[#135c3b] to-[#1e3a5f]',
  scorecard: 'from-[#141422] via-[#271747] to-[#112e36]',
};

function shortName(name: string, max = 13): string {
  const first = name.trim();
  return first.length > max ? first.slice(0, max - 1) + '…' : first;
}

function formatHour(h: number): string {
  return `${String(h).padStart(2, '0')}:00`;
}

export const StoryCard: React.FC<StoryCardProps> = ({
  cardId,
  analytics,
  lang,
  t,
  isProCard,
  isUnlocked,
  onRequestUnlock,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [exporting, setExporting] = useState(false);
  const [saved, setSaved] = useState(false);

  const locked = isProCard && !isUnlocked;
  const p1 = analytics.participants[0];
  const p2 = analytics.participants[1];

  const localeMap: Record<LanguageCode, string> = {
    en: 'en-US',
    tr: 'tr-TR',
    es: 'es-ES',
    pt: 'pt-BR',
    de: 'de-DE',
    fr: 'fr-FR',
    ar: 'ar-SA',
  };
  const locale = localeMap[lang] ?? 'en-US';

  const fmtNum = (n: number) => n.toLocaleString(locale);
  const fmtDate = (d: Date) =>
    new Intl.DateTimeFormat(locale, { month: 'short', day: 'numeric', year: 'numeric' }).format(d);

  const renderPngBlob = async (): Promise<{ dataUrl: string; blob: Blob }> => {
    if (!cardRef.current) throw new Error('Card not mounted');
    const dataUrl = await toPng(cardRef.current, {
      pixelRatio: 3,
      cacheBust: true,
    });
    const res = await fetch(dataUrl);
    const blob = await res.blob();
    return { dataUrl, blob };
  };

  const handleDownload = async () => {
    if (locked) {
      onRequestUnlock();
      return;
    }
    try {
      setExporting(true);
      const { dataUrl } = await renderPngBlob();
      const link = document.createElement('a');
      link.download = `chatwrapped-${analytics.yearLabel}-${cardId}.png`;
      link.href = dataUrl;
      link.click();
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (err) {
      console.error('PNG export failed:', err);
    } finally {
      setExporting(false);
    }
  };

  const handleShare = async () => {
    if (locked) {
      onRequestUnlock();
      return;
    }
    try {
      setExporting(true);
      const { blob, dataUrl } = await renderPngBlob();
      const file = new File([blob], `chatwrapped-${cardId}.png`, { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: `${BRAND_CONFIG.name} ${analytics.yearLabel}`,
          text: `${BRAND_CONFIG.name} ${analytics.yearLabel} ✨`,
        });
      } else {
        const link = document.createElement('a');
        link.download = `chatwrapped-${analytics.yearLabel}-${cardId}.png`;
        link.href = dataUrl;
        link.click();
      }
    } catch {
      // User cancelled native share sheet
    } finally {
      setExporting(false);
    }
  };

  const renderCardBody = () => {
    switch (cardId) {
      case 'overview': {
        const p1Share = p1?.sharePercent ?? 100;
        const p2Share = p2 ? 100 - p1Share : 0;
        return (
          <div className="flex h-full flex-col justify-between">
            <div>
              <span className="text-[10px] font-bold tracking-[0.2em] text-emerald-300/90">
                {t.cardOverviewTag}
              </span>
              <h3 className="mt-1.5 font-display text-2xl font-extrabold leading-tight text-white">
                {t.cardOverviewTitle}
              </h3>
              <p className="mt-1 text-xs font-medium text-white/70">
                {p1 ? shortName(p1.name, 14) : ''}
                {p2 ? ` & ${shortName(p2.name, 14)}` : ''}
                {analytics.isGroupChat ? ` +${analytics.participants.length - 2}` : ''}
              </p>
            </div>

            <div className="my-auto py-3">
              <div className="text-[11px] font-semibold uppercase tracking-widest text-white/65">
                {t.totalMessages}
              </div>
              <div className="mt-1 font-display text-[52px] font-extrabold leading-none tracking-tight text-white">
                {fmtNum(analytics.totalMessages)}
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2.5">
                <div className="rounded-2xl bg-black/25 p-3 ring-1 ring-white/10">
                  <div className="text-[10px] text-white/65">{t.totalWords}</div>
                  <div className="mt-0.5 font-display text-lg font-bold text-white">
                    {fmtNum(analytics.totalWords)}
                  </div>
                </div>
                <div className="rounded-2xl bg-black/25 p-3 ring-1 ring-white/10">
                  <div className="text-[10px] text-white/65">{t.activeDays}</div>
                  <div className="mt-0.5 font-display text-lg font-bold text-emerald-300">
                    {fmtNum(analytics.activeDays)}
                  </div>
                </div>
                <div className="col-span-2 flex items-center justify-between rounded-2xl bg-black/25 px-3.5 py-2.5 ring-1 ring-white/10">
                  <span className="text-xs text-white/75">🔥 {t.longestStreak}</span>
                  <span className="font-display text-base font-extrabold text-amber-300">
                    {analytics.longestStreakDays} {t.daysUnit}
                  </span>
                </div>
              </div>
            </div>

            {p1 && p2 && (
              <div className="rounded-2xl bg-black/30 p-3.5 ring-1 ring-white/10">
                <div className="text-[10px] font-bold uppercase tracking-wider text-white/60">
                  {t.whoTalkedMore}
                </div>
                <div className="mt-1.5 flex justify-between text-xs font-bold">
                  <span className="text-emerald-300">
                    {shortName(p1.name, 11)} {p1Share}%
                  </span>
                  <span className="text-fuchsia-300">
                    {shortName(p2.name, 11)} {p2Share}%
                  </span>
                </div>
                <div className="mt-2 flex h-2.5 overflow-hidden rounded-full bg-white/10">
                  <div
                    style={{ width: `${p1Share}%` }}
                    className="bg-gradient-to-r from-emerald-400 to-teal-300"
                  />
                  <div
                    style={{ width: `${p2Share}%` }}
                    className="bg-gradient-to-r from-fuchsia-500 to-pink-400"
                  />
                </div>
              </div>
            )}
          </div>
        );
      }

      case 'emojis': {
        return (
          <div className="flex h-full flex-col justify-between">
            <div>
              <span className="text-[10px] font-bold tracking-[0.2em] text-amber-200/90">
                {t.cardEmojisTag}
              </span>
              <h3 className="mt-1.5 font-display text-2xl font-extrabold leading-tight text-white">
                {t.cardEmojisTitle}
              </h3>
            </div>

            {/* Top Emojis Showcase */}
            <div className="my-auto space-y-2.5 py-3">
              {analytics.topEmojis.length > 0 ? (
                analytics.topEmojis.slice(0, 5).map((item, idx) => {
                  const maxCount = analytics.topEmojis[0].count || 1;
                  const pct = Math.max(18, Math.round((item.count / maxCount) * 100));
                  return (
                    <div
                      key={item.emoji + idx}
                      className="flex items-center gap-3 rounded-2xl bg-black/25 px-3.5 py-2.5 ring-1 ring-white/10"
                    >
                      <span className="text-2xl leading-none">{item.emoji}</span>
                      <div className="flex-1">
                        <div className="h-2 overflow-hidden rounded-full bg-white/10">
                          <div
                            style={{ width: `${pct}%` }}
                            className="h-full rounded-full bg-gradient-to-r from-amber-300 to-pink-400"
                          />
                        </div>
                      </div>
                      <span className="font-display text-sm font-bold text-white">
                        {fmtNum(item.count)}
                      </span>
                    </div>
                  );
                })
              ) : (
                <div className="rounded-2xl bg-black/25 p-5 text-center text-sm text-white/70">
                  ✨ No emojis found — pure text energy!
                </div>
              )}
            </div>

            {/* Busiest Day */}
            <div className="rounded-2xl bg-black/35 p-4 ring-1 ring-white/15">
              <div className="text-[10px] font-bold uppercase tracking-widest text-amber-300">
                📅 {t.busiestDayLabel}
              </div>
              <div className="mt-1 flex items-baseline justify-between">
                <span className="font-display text-lg font-extrabold text-white">
                  {fmtDate(analytics.busiestDay.date)}
                </span>
                <span className="rounded-lg bg-white/15 px-2.5 py-0.5 text-xs font-bold text-amber-200">
                  {fmtNum(analytics.busiestDay.count)} {t.messagesUnit}
                </span>
              </div>
            </div>
          </div>
        );
      }

      case 'archetype': {
        const arch = t.archetypes[analytics.archetype];
        return (
          <div className="flex h-full flex-col justify-between text-center">
            <div className="text-start">
              <span className="text-[10px] font-bold tracking-[0.2em] text-emerald-300/90">
                {t.cardArchetypeTag}
              </span>
              <h3 className="mt-1.5 font-display text-2xl font-extrabold text-white">
                {t.cardArchetypeTitle}
              </h3>
            </div>

            <div className="my-auto flex flex-col items-center py-2">
              <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-white/15 text-6xl shadow-xl ring-1 ring-white/25 backdrop-blur-md">
                {arch.emoji}
              </div>
              <div className="mt-5 font-display text-2xl font-extrabold leading-tight text-white">
                {arch.name}
              </div>
              <p className="mt-2.5 max-w-[240px] text-xs leading-relaxed text-white/80">
                {arch.desc}
              </p>
            </div>

            <div className="rounded-2xl bg-black/30 p-4 ring-1 ring-white/15">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-white/75">✨ {t.vibeScoreLabel}</span>
                <span className="font-display text-xl font-extrabold text-emerald-300">
                  {analytics.vibeScore}%
                </span>
              </div>
              <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-white/10">
                <div
                  style={{ width: `${analytics.vibeScore}%` }}
                  className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-300"
                />
              </div>
            </div>
          </div>
        );
      }

      case 'reply_speed': {
        const fastest =
          p1 && p2
            ? p1.medianReplyMinutes <= p2.medianReplyMinutes
              ? p1
              : p2
            : p1;
        return (
          <div className="flex h-full flex-col justify-between">
            <div>
              <span className="text-[10px] font-bold tracking-[0.2em] text-cyan-300">
                {t.cardReplyTag}
              </span>
              <h3 className="mt-1.5 font-display text-2xl font-extrabold text-white">
                {t.cardReplyTitle}
              </h3>
            </div>

            <div className="my-auto space-y-3 py-2">
              {/* Reply speed head to head */}
              <div className="rounded-2xl bg-black/30 p-3.5 ring-1 ring-white/10">
                <div className="text-[10px] font-bold uppercase tracking-wider text-cyan-200/80">
                  ⚡ {t.medianReplyLabel}
                </div>
                <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                  {analytics.participants.slice(0, 2).map((p, idx) => (
                    <div
                      key={p.name}
                      className={`rounded-xl p-2.5 ${
                        fastest?.name === p.name
                          ? 'bg-cyan-400/20 ring-1 ring-cyan-300/50'
                          : 'bg-white/5'
                      }`}
                    >
                      <div className="truncate text-[11px] font-semibold text-white/80">
                        {idx === 0 && fastest?.name === p.name ? '🏆 ' : ''}
                        {shortName(p.name, 10)}
                      </div>
                      <div className="mt-0.5 font-display text-2xl font-extrabold text-white">
                        {p.medianReplyMinutes}
                        <span className="ms-1 text-xs font-semibold text-cyan-200">{t.minUnit}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Conversation Starters & Double Texts */}
              {p1 && p2 && (
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-2xl bg-black/30 p-3 ring-1 ring-white/10">
                    <div className="text-[10px] font-bold text-white/65">💬 {t.whoStartsFirst}</div>
                    <div className="mt-1.5 space-y-1 text-xs">
                      <div className="flex justify-between">
                        <span className="truncate text-white/80">{shortName(p1.name, 8)}</span>
                        <span className="font-bold text-cyan-300">{p1.conversationStarts}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="truncate text-white/80">{shortName(p2.name, 8)}</span>
                        <span className="font-bold text-white">{p2.conversationStarts}</span>
                      </div>
                    </div>
                  </div>
                  <div className="rounded-2xl bg-black/30 p-3 ring-1 ring-white/10">
                    <div className="text-[10px] font-bold text-white/65">🔥 {t.doubleTexterLabel}</div>
                    <div className="mt-1.5 space-y-1 text-xs">
                      <div className="flex justify-between">
                        <span className="truncate text-white/80">{shortName(p1.name, 8)}</span>
                        <span className="font-bold text-amber-300">{p1.doubleTextCount}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="truncate text-white/80">{shortName(p2.name, 8)}</span>
                        <span className="font-bold text-white">{p2.doubleTextCount}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Longest Silence */}
            <div className="rounded-2xl bg-black/35 p-3.5 ring-1 ring-white/15">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-white/75">👻 {t.longestSilenceLabel}</span>
                <span className="font-display text-lg font-extrabold text-amber-300">
                  {analytics.longestSilence.hours} {t.hoursUnit}
                </span>
              </div>
              <div className="mt-1 text-[11px] text-white/65">
                {t.brokenBy}: <span className="font-bold text-white">{shortName(analytics.longestSilence.breaker, 14)}</span>
              </div>
            </div>
          </div>
        );
      }

      case 'vibe_tracker': {
        const rows = [
          {
            icon: '❤️',
            label: t.affectionLabel,
            v1: p1?.loveCount ?? 0,
            v2: p2?.loveCount ?? 0,
            barColor: 'from-rose-400 to-pink-500',
          },
          {
            icon: '🙏',
            label: t.apologiesLabel,
            v1: p1?.apologyCount ?? 0,
            v2: p2?.apologyCount ?? 0,
            barColor: 'from-amber-400 to-orange-500',
          },
          {
            icon: '😂',
            label: t.laughsLabel,
            v1: p1?.laughCount ?? 0,
            v2: p2?.laughCount ?? 0,
            barColor: 'from-emerald-400 to-teal-400',
          },
        ];

        return (
          <div className="flex h-full flex-col justify-between">
            <div>
              <span className="text-[10px] font-bold tracking-[0.2em] text-pink-300">
                {t.cardVibeTag}
              </span>
              <h3 className="mt-1.5 font-display text-2xl font-extrabold text-white">
                {t.cardVibeTitle}
              </h3>
            </div>

            <div className="my-auto space-y-3.5 py-2">
              {rows.map((row) => {
                const total = Math.max(1, row.v1 + row.v2);
                const pct1 = Math.round((row.v1 / total) * 100);
                return (
                  <div
                    key={row.label}
                    className="rounded-2xl bg-black/30 p-3.5 ring-1 ring-white/10"
                  >
                    <div className="flex items-center justify-between text-xs font-bold text-white">
                      <span>
                        {row.icon} {row.label}
                      </span>
                      <span className="text-white/65">{fmtNum(row.v1 + row.v2)}</span>
                    </div>

                    <div className="mt-2 flex items-baseline justify-between text-xs">
                      <span className="font-semibold text-pink-200">
                        {p1 ? shortName(p1.name, 10) : ''}:{' '}
                        <strong className="font-display text-base text-white">{fmtNum(row.v1)}</strong>
                      </span>
                      {p2 && (
                        <span className="font-semibold text-fuchsia-200">
                          {shortName(p2.name, 10)}:{' '}
                          <strong className="font-display text-base text-white">
                            {fmtNum(row.v2)}
                          </strong>
                        </span>
                      )}
                    </div>

                    {p2 && (
                      <div className="mt-2 flex h-2 overflow-hidden rounded-full bg-white/15">
                        <div
                          style={{ width: `${pct1}%` }}
                          className={`bg-gradient-to-r ${row.barColor}`}
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="text-center text-[11px] font-medium text-white/60">
              {p1 && p2
                ? `${shortName(p1.name, 12)} vs ${shortName(p2.name, 12)}`
                : analytics.yearLabel}
            </div>
          </div>
        );
      }

      case 'rhythm': {
        const maxMonth = Math.max(1, ...analytics.monthlyCounts);
        return (
          <div className="flex h-full flex-col justify-between">
            <div>
              <span className="text-[10px] font-bold tracking-[0.2em] text-violet-300">
                {t.cardRhythmTag}
              </span>
              <h3 className="mt-1.5 font-display text-2xl font-extrabold text-white">
                {t.cardRhythmTitle}
              </h3>
            </div>

            {/* 12 Month Bar Chart */}
            <div className="my-auto rounded-2xl bg-black/30 p-4 ring-1 ring-white/10">
              <div className="text-[10px] font-bold uppercase tracking-wider text-white/70">
                📊 {t.monthlyActivity}
              </div>
              <div className="mt-4 flex h-32 items-end justify-between gap-1.5">
                {analytics.monthlyCounts.map((count, idx) => {
                  const hPct = Math.max(6, Math.round((count / maxMonth) * 100));
                  const isMax = count === maxMonth && count > 0;
                  return (
                    <div key={idx} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                      <div className="flex w-full flex-1 items-end">
                        <div
                          style={{ height: `${hPct}%` }}
                          className={`w-full rounded-t-md ${
                            isMax
                              ? 'bg-gradient-to-t from-emerald-400 to-amber-300'
                              : 'bg-gradient-to-t from-violet-500/80 to-fuchsia-400/90'
                          }`}
                        />
                      </div>
                      <span className="text-[9px] font-bold text-white/70">
                        {t.monthsShort[idx]}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Peak Hour & Night Owl */}
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-2xl bg-black/35 p-3.5 ring-1 ring-white/15">
                <div className="text-[10px] font-bold text-white/65">⏰ {t.peakHourLabel}</div>
                <div className="mt-1 font-display text-2xl font-extrabold text-amber-300">
                  {formatHour(analytics.peakHour)}
                </div>
              </div>
              <div className="rounded-2xl bg-black/35 p-3.5 ring-1 ring-white/15">
                <div className="text-[10px] font-bold text-white/65">🌙 {t.nightOwlLabel}</div>
                <div className="mt-1 font-display text-2xl font-extrabold text-emerald-300">
                  {analytics.nightOwlPercent}%
                </div>
              </div>
            </div>
          </div>
        );
      }

      case 'words': {
        return (
          <div className="flex h-full flex-col justify-between">
            <div>
              <span className="text-[10px] font-bold tracking-[0.2em] text-lime-300">
                {t.cardWordsTag}
              </span>
              <h3 className="mt-1.5 font-display text-2xl font-extrabold text-white">
                {t.cardWordsTitle}
              </h3>
            </div>

            <div className="my-auto space-y-3.5 py-2">
              {analytics.participants.slice(0, 2).map((p, idx) => (
                <div
                  key={p.name}
                  className="rounded-2xl bg-black/30 p-3.5 ring-1 ring-white/10"
                >
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className={idx === 0 ? 'text-lime-300' : 'text-cyan-300'}>
                      {shortName(p.name, 14)}
                    </span>
                    <span className="text-[10px] text-white/60">
                      ~{p.avgWordsPerMsg} {t.wordsPerMsgUnit}
                    </span>
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {p.topWords.slice(0, 6).map((w) => (
                      <span
                        key={w.word}
                        className="rounded-full bg-white/12 px-2.5 py-1 text-xs font-semibold text-white ring-1 ring-white/15"
                      >
                        {w.word}{' '}
                        <span className="text-[10px] text-lime-200/80">×{w.count}</span>
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center text-[11px] font-medium text-white/65">
              💬 {t.signatureWords}
            </div>
          </div>
        );
      }

      case 'scorecard': {
        const arch = t.archetypes[analytics.archetype];
        const totalLove = analytics.participants.reduce((s, p) => s + p.loveCount, 0);
        const totalApologies = analytics.participants.reduce((s, p) => s + p.apologyCount, 0);
        return (
          <div className="flex h-full flex-col justify-between">
            <div>
              <span className="text-[10px] font-bold tracking-[0.2em] text-amber-300">
                {t.cardScorecardTag}
              </span>
              <h3 className="mt-1 font-display text-2xl font-extrabold text-white">
                {t.cardScorecardTitle}
              </h3>
            </div>

            {/* Viral Receipt Card */}
            <div className="my-auto rounded-2xl bg-[#fbfaf5] p-4 font-mono text-[#16161f] shadow-xl">
              <div className="border-b border-dashed border-slate-400 pb-2 text-center">
                <div className="text-xs font-extrabold tracking-widest uppercase">
                  {BRAND_CONFIG.name} • {analytics.yearLabel}
                </div>
                <div className="mt-0.5 text-[10px] text-slate-600">
                  {p1 ? shortName(p1.name, 12) : ''}
                  {p2 ? ` × ${shortName(p2.name, 12)}` : ''}
                </div>
              </div>

              <div className="mt-2.5 space-y-1.5 text-[11px]">
                <div className="flex justify-between">
                  <span>{t.totalMessages}</span>
                  <span className="font-bold">{fmtNum(analytics.totalMessages)}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t.longestStreak}</span>
                  <span className="font-bold">
                    {analytics.longestStreakDays} {t.daysUnit}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>{t.peakHourLabel}</span>
                  <span className="font-bold">{formatHour(analytics.peakHour)}</span>
                </div>
                <div className="flex justify-between">
                  <span>❤️ {t.affectionLabel}</span>
                  <span className="font-bold">{fmtNum(totalLove)}</span>
                </div>
                <div className="flex justify-between">
                  <span>🙏 {t.apologiesLabel}</span>
                  <span className="font-bold">{fmtNum(totalApologies)}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t.topEmojiLabel}</span>
                  <span className="font-bold">{analytics.topEmojis[0]?.emoji ?? '✨'}</span>
                </div>
              </div>

              <div className="mt-3 border-t border-dashed border-slate-400 pt-2.5 text-center">
                <div className="text-[10px] font-bold uppercase text-slate-500">
                  {arch.emoji} {arch.name}
                </div>
                <div className="mt-1 text-base font-extrabold tracking-tight text-violet-700">
                  {t.vibeScoreLabel}: {analytics.vibeScore}%
                </div>
              </div>
            </div>

            <div className="text-center text-[10px] font-bold tracking-widest text-white/60 uppercase">
              {BRAND_CONFIG.year} WRAPPED EDITION
            </div>
          </div>
        );
      }
    }
  };

  return (
    <div className="flex flex-col items-center">
      {/* 9:16 Exportable Story Card */}
      <div className="relative w-full max-w-[330px]">
        <div
          ref={cardRef}
          className={`story-aspect relative flex w-full flex-col overflow-hidden rounded-[28px] bg-gradient-to-br ${CARD_THEMES[cardId]} p-6 shadow-2xl shadow-black/50 ring-1 ring-white/20`}
        >
          {/* Decorative glow orbs inside card for rich export */}
          <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/15 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-12 h-44 w-44 rounded-full bg-black/30 blur-2xl" />

          {/* Header Pill */}
          <div className="relative z-10 flex items-center justify-between">
            <span className="inline-flex items-center gap-1 rounded-full bg-black/30 px-2.5 py-1 text-[10px] font-bold tracking-wider text-white/90">
              <Sparkles className="h-3 w-3 text-emerald-300" />
              {BRAND_CONFIG.name} {analytics.yearLabel}
            </span>
            {isProCard && (
              <span className="rounded-full bg-amber-400/20 px-2 py-0.5 text-[9px] font-extrabold tracking-wider text-amber-300 ring-1 ring-amber-300/35">
                {t.proBadge}
              </span>
            )}
          </div>

          {/* Content Area (blurred when locked) */}
          <div className={`relative z-10 mt-4 flex-1 ${locked ? 'select-none blur-md opacity-70' : ''}`}>
            {renderCardBody()}
          </div>

          {/* Viral Watermark on Free cards when not Pro unlocked */}
          {!isUnlocked && (
            <div className="relative z-10 mt-3 text-center text-[10px] font-semibold tracking-wide text-white/60">
              {t.watermarkText}
            </div>
          )}
        </div>

        {/* Locked Overlay (outside export ref so it never leaks into unlocked export) */}
        {locked && (
          <div
            onClick={onRequestUnlock}
            className="absolute inset-0 z-20 flex cursor-pointer flex-col items-center justify-center rounded-[28px] bg-black/45 p-6 text-center backdrop-blur-[3px] transition hover:bg-black/35"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-fuchsia-500 to-violet-600 text-white shadow-xl shadow-fuchsia-500/40">
              <Lock className="h-6 w-6" />
            </div>
            <h4 className="mt-4 font-display text-lg font-extrabold text-white">
              {t.lockedTitle}
            </h4>
            <p className="mt-1.5 max-w-[230px] text-xs leading-relaxed text-slate-200">
              {t.lockedDesc}
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-400 via-fuchsia-500 to-violet-500 px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-fuchsia-500/30">
              <Sparkles className="h-3.5 w-3.5" />
              {t.unlockNow}
            </span>
          </div>
        )}
      </div>

      {/* Card Action Buttons */}
      <div className="mt-3 flex w-full max-w-[330px] gap-2">
        <button
          type="button"
          onClick={handleDownload}
          disabled={exporting}
          className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition cursor-pointer ${
            locked
              ? 'border border-fuchsia-400/35 bg-fuchsia-500/15 text-fuchsia-200 hover:bg-fuchsia-500/25'
              : 'bg-white/10 text-white hover:bg-white/20'
          }`}
        >
          {locked ? (
            <>
              <Lock className="h-3.5 w-3.5" />
              <span>{t.unlockNow}</span>
            </>
          ) : saved ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              <span className="text-emerald-300">PNG Saved!</span>
            </>
          ) : (
            <>
              <Download className="h-3.5 w-3.5" />
              <span>{exporting ? t.downloading : t.downloadStory}</span>
            </>
          )}
        </button>

        {!locked && (
          <button
            type="button"
            onClick={handleShare}
            disabled={exporting}
            aria-label={t.shareStory}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs font-semibold text-white transition hover:bg-white/15 cursor-pointer"
          >
            <Share2 className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{t.shareStory}</span>
          </button>
        )}
      </div>
    </div>
  );
};

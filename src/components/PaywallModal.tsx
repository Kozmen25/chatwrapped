import React, { useState } from 'react';
import { X, Check, Sparkles, LockOpen, ExternalLink, KeyRound } from 'lucide-react';
import type { LanguageCode } from '../types/chat';
import type { TranslationDict } from '../i18n/translations';
import {
  BRAND_CONFIG,
  REGIONAL_PRICING,
  setProUnlocked,
  verifyUnlockCode,
} from '../config/monetization';

interface PaywallModalProps {
  open: boolean;
  onClose: () => void;
  lang: LanguageCode;
  t: TranslationDict;
  onUnlocked: () => void;
}

export const PaywallModal: React.FC<PaywallModalProps> = ({
  open,
  onClose,
  lang,
  t,
  onUnlocked,
}) => {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  if (!open) return null;

  const price = REGIONAL_PRICING[lang] ?? REGIONAL_PRICING.en;

  const handleApplyCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (verifyUnlockCode(code)) {
      setError('');
      setCode('');
      onUnlocked();
      onClose();
    } else {
      setError(t.invalidCodeErr);
    }
  };

  const handleOwnerPreview = () => {
    setProUnlocked(true);
    onUnlocked();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md">
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/15 bg-[#10101b] p-6 shadow-2xl shadow-fuchsia-950/50 sm:p-7">
        {/* Ambient top glow */}
        <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-72 -translate-x-1/2 rounded-full bg-gradient-to-r from-fuchsia-500/40 via-violet-500/40 to-emerald-400/40 blur-3xl" />

        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute end-4 top-4 rounded-full bg-white/10 p-2 text-slate-300 transition hover:bg-white/20 hover:text-white cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-fuchsia-400/30 bg-fuchsia-500/15 px-3 py-1 text-[11px] font-bold tracking-wider text-fuchsia-300">
            <Sparkles className="h-3.5 w-3.5" />
            {t.paywallBadge}
          </div>

          <h2 className="mt-3 font-display text-2xl font-bold text-white">{t.paywallTitle}</h2>
          <p className="mt-1.5 text-sm text-slate-300">{t.paywallSubtitle}</p>

          {/* Price Block */}
          <div className="mt-5 flex items-baseline gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <span className="font-display text-4xl font-extrabold text-white">{price.display}</span>
            <span className="text-lg font-medium text-slate-500 line-through">
              {price.originalDisplay}
            </span>
            <span className="ms-auto rounded-lg bg-emerald-500/20 px-2.5 py-1 text-xs font-bold text-emerald-300">
              -60%
            </span>
          </div>
          <p className="mt-1.5 text-xs text-slate-400">{t.oneTimePayment}</p>

          {/* Perks */}
          <ul className="mt-4 space-y-2.5">
            {t.paywallPerks.map((perk, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-200">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <span>{perk}</span>
              </li>
            ))}
          </ul>

          {/* Checkout CTA */}
          <a
            href={price.checkoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-400 via-fuchsia-500 to-violet-500 px-5 py-3.5 text-base font-bold text-white shadow-lg shadow-fuchsia-500/30 transition hover:brightness-110 active:scale-[0.99]"
          >
            <LockOpen className="h-5 w-5" />
            <span>{t.paywallCta} — {price.display}</span>
            <ExternalLink className="h-4 w-4 opacity-80" />
          </a>

          {/* Unlock Code Form */}
          <form onSubmit={handleApplyCode} className="mt-5 border-t border-white/10 pt-4">
            <label className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
              <KeyRound className="h-3.5 w-3.5" />
              {t.haveCodeLabel}
            </label>
            <div className="mt-2 flex gap-2">
              <input
                type="text"
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  setError('');
                }}
                placeholder={t.codePlaceholder}
                className="flex-1 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-fuchsia-400 focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-xl bg-white/15 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/25 cursor-pointer"
              >
                {t.applyCodeBtn}
              </button>
            </div>
            {error && <p className="mt-1.5 text-xs text-rose-400">{error}</p>}
          </form>

          {/* Owner Test Mode Preview */}
          {BRAND_CONFIG.enableOwnerPreviewUnlock && (
            <div className="mt-4 rounded-xl border border-dashed border-amber-400/35 bg-amber-500/10 p-3 text-center">
              <button
                type="button"
                onClick={handleOwnerPreview}
                className="text-xs font-bold text-amber-300 underline decoration-amber-400/60 underline-offset-2 transition hover:text-amber-200 cursor-pointer"
              >
                ⚡ {t.ownerPreviewBtn}
              </button>
              <p className="mt-1 text-[10px] text-amber-200/70">{t.ownerPreviewHint}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

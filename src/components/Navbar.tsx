import React, { useState, useRef, useEffect } from 'react';
import { Globe, ShieldCheck, ChevronDown, Sparkles } from 'lucide-react';
import type { LanguageCode } from '../types/chat';
import { LANGUAGES } from '../i18n/translations';
import { BRAND_CONFIG } from '../config/monetization';

interface NavbarProps {
  lang: LanguageCode;
  onChangeLang: (lang: LanguageCode) => void;
  onLogoClick: () => void;
  isUnlocked: boolean;
  unlockedBadge: string;
  localBadge: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onChangeLang,
  onLogoClick,
  isUnlocked,
  unlockedBadge,
  localBadge,
}) => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const currentLang = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#07070c]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <button
          onClick={onLogoClick}
          className="group flex items-center gap-2.5 text-left transition hover:opacity-90 cursor-pointer"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 via-fuchsia-500 to-violet-600 shadow-lg shadow-fuchsia-500/25">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-1.5 font-display text-lg font-bold tracking-tight text-white">
              {BRAND_CONFIG.name}
              <span className="rounded-md bg-white/10 px-1.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                {BRAND_CONFIG.year}
              </span>
            </div>
          </div>
        </button>

        <div className="flex items-center gap-2.5 sm:gap-3">
          {isUnlocked ? (
            <span className="hidden items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-300 sm:inline-flex">
              <Sparkles className="h-3.5 w-3.5" />
              {unlockedBadge}
            </span>
          ) : (
            <span className="hidden items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300 md:inline-flex">
              <ShieldCheck className="h-3.5 w-3.5" />
              {localBadge}
            </span>
          )}

          {/* Language Switcher */}
          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label="Change language"
              className="flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm font-medium text-white transition hover:border-white/30 hover:bg-white/10 cursor-pointer"
            >
              <Globe className="h-4 w-4 text-fuchsia-300" />
              <span className="text-base leading-none">{currentLang.flag}</span>
              <span className="hidden sm:inline">{currentLang.label}</span>
              <ChevronDown className={`h-3.5 w-3.5 text-slate-400 transition ${open ? 'rotate-180' : ''}`} />
            </button>

            {open && (
              <div className="absolute end-0 mt-2 w-44 overflow-hidden rounded-2xl border border-white/15 bg-[#12121e] p-1.5 shadow-2xl shadow-black/60">
                {LANGUAGES.map((item) => (
                  <button
                    key={item.code}
                    onClick={() => {
                      onChangeLang(item.code);
                      setOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm transition cursor-pointer ${
                      item.code === lang
                        ? 'bg-gradient-to-r from-fuchsia-500/25 to-violet-500/25 font-semibold text-white'
                        : 'text-slate-300 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span>{item.flag}</span>
                      <span>{item.label}</span>
                    </span>
                    {item.code === lang && (
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

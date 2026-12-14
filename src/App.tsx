import React, { useEffect, useMemo, useState } from 'react';
import type { ChatMessage, LanguageCode } from './types/chat';
import {
  detectBrowserLanguage,
  LANGUAGES,
  TRANSLATIONS,
} from './i18n/translations';
import { extractChatTextFromFile, parseWhatsAppText } from './utils/whatsappParser';
import { analyzeChat, getAvailableYears } from './utils/chatAnalytics';
import { generateDemoMessages } from './utils/demoGenerator';
import { isProUnlocked, verifyUnlockCode } from './config/monetization';
import { Navbar } from './components/Navbar';
import { LandingHero } from './components/LandingHero';
import { ResultsDashboard } from './components/ResultsDashboard';
import { PaywallModal } from './components/PaywallModal';

export function App() {
  const [lang, setLang] = useState<LanguageCode>(() => detectBrowserLanguage());
  const [messages, setMessages] = useState<ChatMessage[] | null>(null);
  const [selectedYear, setSelectedYear] = useState<number | 'all'>('all');
  const [isDemo, setIsDemo] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [unlocked, setUnlocked] = useState<boolean>(() => isProUnlocked());
  const [paywallOpen, setPaywallOpen] = useState(false);

  const t = TRANSLATIONS[lang] ?? TRANSLATIONS.en;
  const langMeta = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];

  // Auto-apply RTL for Arabic and update <html lang>
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = langMeta.dir;
  }, [lang, langMeta.dir]);

  // Support post-checkout redirect unlock: e.g. https://yourdomain.com/?unlock=CW2026PRO
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const unlockParam = params.get('unlock');
    if (unlockParam && verifyUnlockCode(unlockParam)) {
      setUnlocked(true);
      params.delete('unlock');
      const nextUrl =
        window.location.pathname + (params.toString() ? `?${params.toString()}` : '');
      window.history.replaceState({}, '', nextUrl);
    }
  }, []);

  // Re-localize demo chat dynamically when switching language while in demo mode
  useEffect(() => {
    if (isDemo && messages) {
      const freshDemo = generateDemoMessages(lang);
      setMessages(freshDemo);
    }
  }, [lang]);

  const availableYears = useMemo(
    () => (messages ? getAvailableYears(messages) : []),
    [messages]
  );

  const analytics = useMemo(() => {
    if (!messages || messages.length === 0) return null;
    try {
      return analyzeChat(messages, selectedYear);
    } catch {
      return analyzeChat(messages, 'all');
    }
  }, [messages, selectedYear]);

  const handleFileSelected = async (file: File) => {
    setErrorMsg(null);
    setIsLoading(true);
    try {
      const rawText = await extractChatTextFromFile(file);
      const parsed = parseWhatsAppText(rawText);
      if (parsed.length < 3) {
        setErrorMsg(t.parseError);
        return;
      }
      const years = getAvailableYears(parsed);
      setIsDemo(false);
      setMessages(parsed);
      setSelectedYear(years.includes(2026) ? 2026 : 'all');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      const msg = err instanceof Error && err.message === 'NO_TXT_IN_ZIP'
        ? t.noTxtInZip
        : t.parseError;
      setErrorMsg(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleTryDemo = () => {
    setErrorMsg(null);
    const demoMsgs = generateDemoMessages(lang);
    setIsDemo(true);
    setMessages(demoMsgs);
    setSelectedYear(2026);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setMessages(null);
    setIsDemo(false);
    setErrorMsg(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#07070c] text-white">
      <Navbar
        lang={lang}
        onChangeLang={setLang}
        onLogoClick={handleReset}
        isUnlocked={unlocked}
        unlockedBadge={t.unlockedBadge}
        localBadge={t.localBadge}
      />

      {analytics ? (
        <ResultsDashboard
          analytics={analytics}
          availableYears={availableYears}
          selectedYear={selectedYear}
          onSelectYear={setSelectedYear}
          lang={lang}
          t={t}
          isDemo={isDemo}
          isUnlocked={unlocked}
          onOpenPaywall={() => setPaywallOpen(true)}
          onReset={handleReset}
        />
      ) : (
        <LandingHero
          t={t}
          onFileSelected={handleFileSelected}
          onTryDemo={handleTryDemo}
          isLoading={isLoading}
          errorMsg={errorMsg}
        />
      )}

      <footer className="border-t border-white/10 py-6 text-center text-xs text-slate-500">
        <div className="mx-auto max-w-6xl px-4">{t.footerPrivacy}</div>
      </footer>

      <PaywallModal
        open={paywallOpen}
        onClose={() => setPaywallOpen(false)}
        lang={lang}
        t={t}
        onUnlocked={() => setUnlocked(true)}
      />
    </div>
  );
}

export default App;

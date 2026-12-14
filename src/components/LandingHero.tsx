import React, { useRef, useState } from 'react';
import {
  UploadCloud,
  Sparkles,
  ShieldCheck,
  Smartphone,
  Zap,
  Heart,
  Award,
  Download,
  AlertCircle,
} from 'lucide-react';
import type { TranslationDict } from '../i18n/translations';

interface LandingHeroProps {
  t: TranslationDict;
  onFileSelected: (file: File) => void;
  onTryDemo: () => void;
  isLoading: boolean;
  errorMsg: string | null;
}

export const LandingHero: React.FC<LandingHeroProps> = ({
  t,
  onFileSelected,
  onTryDemo,
  isLoading,
  errorMsg,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [osTab, setOsTab] = useState<'ios' | 'android'>('ios');

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    onFileSelected(files[0]);
  };

  const featureIcons = [Zap, Heart, Award, Download];

  return (
    <main className="relative overflow-hidden pb-24">
      {/* Ambient Background Mesh */}
      <div className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-fuchsia-600/25 via-violet-600/20 to-emerald-500/25 blur-[110px] animate-glow" />

      <div className="relative mx-auto max-w-6xl px-4 pt-12 sm:px-6 sm:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Hero + Upload Zone */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-fuchsia-400/30 bg-fuchsia-500/10 px-3.5 py-1.5 text-xs font-bold tracking-wider text-fuchsia-300">
              <Sparkles className="h-3.5 w-3.5" />
              {t.badge2026}
            </div>

            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-6xl">
              {t.heroTitleStart}
              <span className="bg-gradient-to-r from-emerald-300 via-fuchsia-400 to-amber-300 bg-clip-text text-transparent">
                {t.heroTitleAccent}
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {t.heroSubtitle}
            </p>

            {/* Upload Dropzone */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                handleFiles(e.dataTransfer.files);
              }}
              onClick={() => inputRef.current?.click()}
              className={`group mt-8 cursor-pointer rounded-3xl border-2 border-dashed p-7 text-center transition-all sm:p-9 ${
                isDragging
                  ? 'border-emerald-400 bg-emerald-500/15 scale-[1.01]'
                  : 'border-white/20 bg-white/[0.04] hover:border-fuchsia-400/60 hover:bg-white/[0.07]'
              }`}
            >
              <input
                ref={inputRef}
                type="file"
                accept=".txt,.zip"
                className="hidden"
                onChange={(e) => {
                  handleFiles(e.target.files);
                  e.target.value = '';
                }}
              />

              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400/20 via-fuchsia-500/25 to-violet-500/25 ring-1 ring-white/15 transition group-hover:scale-110">
                <UploadCloud className="h-7 w-7 text-emerald-300" />
              </div>

              <h3 className="mt-4 font-display text-lg font-bold text-white sm:text-xl">
                {isLoading ? '...' : t.uploadTitle}
              </h3>
              <p className="mt-1 text-sm text-slate-400">{t.uploadSubtitle}</p>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 via-fuchsia-500 to-violet-500 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-fuchsia-500/25 transition group-hover:brightness-110">
                  {t.uploadButton}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onTryDemo();
                  }}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20 cursor-pointer"
                >
                  <Sparkles className="h-4 w-4 text-amber-300" />
                  {t.tryDemoButton}
                </button>
              </div>
            </div>

            {errorMsg && (
              <div className="mt-4 flex items-center gap-2.5 rounded-2xl border border-rose-500/35 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
                <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Zero-Upload Privacy Guarantee */}
            <div className="mt-5 flex items-center gap-3 rounded-2xl border border-emerald-400/20 bg-emerald-500/[0.07] px-4 py-3">
              <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-400" />
              <div className="text-xs sm:text-sm">
                <p className="font-semibold text-emerald-300">{t.privacyPill}</p>
                <p className="text-slate-400">{t.privacyNote}</p>
              </div>
            </div>
          </div>

          {/* Right: Viral Floating Story Card Preview */}
          <div className="flex justify-center lg:col-span-5">
            <div className="relative w-full max-w-[310px]">
              {/* Back decorative tilted card */}
              <div className="absolute -right-6 top-8 h-[420px] w-full rotate-6 rounded-[32px] border border-white/15 bg-gradient-to-br from-orange-500/80 via-pink-600/80 to-purple-900/90 p-5 opacity-70 shadow-2xl blur-[0.5px]" />

              {/* Front floating mock card */}
              <div className="animate-float relative overflow-hidden rounded-[32px] border border-white/25 bg-gradient-to-br from-[#1b1046] via-[#51156e] to-[#0f3d3e] p-6 shadow-2xl shadow-fuchsia-950/60">
                <div className="flex items-center justify-between text-[11px] font-bold tracking-widest text-white/75">
                  <span>CHATWRAPPED 2026</span>
                  <span>✨ 96% VIBE</span>
                </div>

                <div className="mt-6">
                  <div className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                    {t.totalMessages}
                  </div>
                  <div className="font-display text-5xl font-extrabold tracking-tight text-white">
                    18,492
                  </div>
                </div>

                {/* Split bar preview */}
                <div className="mt-5 rounded-2xl bg-black/30 p-3.5 backdrop-blur-md">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-emerald-300">Maya • 54%</span>
                    <span className="text-fuchsia-300">Alex • 46%</span>
                  </div>
                  <div className="mt-2 flex h-2.5 overflow-hidden rounded-full bg-white/10">
                    <div className="w-[54%] bg-gradient-to-r from-emerald-400 to-teal-300" />
                    <div className="w-[46%] bg-gradient-to-r from-fuchsia-500 to-pink-400" />
                  </div>
                </div>

                {/* Mini viral stats */}
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  <div className="rounded-2xl bg-white/10 p-3 backdrop-blur-sm">
                    <div className="text-[11px] text-white/70">🙏 {t.apologiesLabel}</div>
                    <div className="mt-0.5 font-display text-xl font-bold text-white">142 vs 19</div>
                  </div>
                  <div className="rounded-2xl bg-white/10 p-3 backdrop-blur-sm">
                    <div className="text-[11px] text-white/70">⚡ {t.medianReplyLabel}</div>
                    <div className="mt-0.5 font-display text-xl font-bold text-emerald-300">2.4m</div>
                  </div>
                </div>

                {/* Archetype pill */}
                <div className="mt-4 flex items-center gap-3 rounded-2xl border border-white/15 bg-black/35 p-3">
                  <span className="text-3xl">🌙</span>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                      {t.cardArchetypeTitle}
                    </div>
                    <div className="font-display text-sm font-bold text-white">
                      {t.archetypes.midnight_philosophers.name}
                    </div>
                  </div>
                </div>

                <div className="mt-5 text-center text-[10px] font-medium tracking-wide text-white/55">
                  chatwrapped.app
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Grid */}
        <section className="mt-20">
          <h2 className="text-center font-display text-2xl font-bold text-white sm:text-3xl">
            {t.featuresTitle}
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.features.map((feat, idx) => {
              const Icon = featureIcons[idx % featureIcons.length];
              return (
                <div
                  key={idx}
                  className="glass-panel rounded-2xl p-5 transition hover:border-white/20 hover:bg-white/[0.06]"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500/25 to-emerald-400/25 text-emerald-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-white">{feat.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{feat.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* How to Export Guide */}
        <section className="mt-16 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300">
                <Smartphone className="h-5 w-5" />
              </div>
              <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
                {t.howToTitle}
              </h2>
            </div>

            <div className="flex rounded-xl border border-white/10 bg-black/40 p-1">
              <button
                type="button"
                onClick={() => setOsTab('ios')}
                className={`rounded-lg px-4 py-1.5 text-xs font-bold transition cursor-pointer ${
                  osTab === 'ios'
                    ? 'bg-white text-black shadow'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {t.iosTab}
              </button>
              <button
                type="button"
                onClick={() => setOsTab('android')}
                className={`rounded-lg px-4 py-1.5 text-xs font-bold transition cursor-pointer ${
                  osTab === 'android'
                    ? 'bg-white text-black shadow'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {t.androidTab}
              </button>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {(osTab === 'ios' ? t.iosSteps : t.androidSteps).map((step, i) => (
              <div key={i} className="rounded-2xl border border-white/10 bg-black/30 p-4">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-fuchsia-500/20 font-display text-xs font-bold text-fuchsia-300">
                  {i + 1}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-200">{step}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};

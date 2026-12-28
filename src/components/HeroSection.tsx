import { useState } from 'react';
import { Monitor, Moon, Sun, ArrowRight } from 'lucide-react';
import { AUDIUM_CONTENT, THEME_OPTIONS, type ThemeMode } from '../data/audium';

interface HeroSectionProps {
  theme: ThemeMode;
  onThemeChange: (next: ThemeMode) => void;
}

export function HeroSection({ theme, onThemeChange }: HeroSectionProps) {
  const [bannerError, setBannerError] = useState(false);

  const activeThemeMeta = THEME_OPTIONS.find((item) => item.id === theme) ?? THEME_OPTIONS[0];

  return (
    <section id="top" className="mx-auto max-w-[1200px] px-6 pb-16 pt-8 lg:px-8 lg:pb-24 lg:pt-10">
      {/* Compact theme preview toolbar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <p
          className="text-sm font-medium"
          style={{ color: 'var(--color-text-muted)' }}
        >
          <span>{AUDIUM_CONTENT.hero.eyebrow}</span>
          <span aria-hidden="true" className="mx-2 opacity-60">
            ·
          </span>
          <span>{AUDIUM_CONTENT.status}</span>
        </p>

        <div
          role="group"
          aria-label="Preview Audium themes"
          className="inline-flex items-center gap-1 rounded-[14px] border p-1"
          style={{
            backgroundColor: 'var(--color-surface-low)',
            borderColor: 'var(--color-border)',
          }}
        >
          {THEME_OPTIONS.map((option) => {
            const active = theme === option.id;
            const Icon =
              option.id === 'light' ? Sun : option.id === 'dark' ? Moon : Monitor;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => onThemeChange(option.id)}
                aria-pressed={active}
                className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[10px] px-3 py-1.5 text-xs font-semibold transition-all duration-150"
                style={{
                  backgroundColor: active ? 'var(--color-primary)' : 'transparent',
                  color: active ? 'var(--color-on-primary)' : 'var(--color-text-muted)',
                }}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{option.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Dominant 16:9 hero banner frame */}
      <div
        className="relative overflow-hidden rounded-[24px] border sm:rounded-[32px]"
        style={{
          backgroundColor: '#2F586A',
          borderColor: 'var(--color-border)',
        }}
      >
        <div className="relative aspect-[4/5] w-full sm:aspect-[16/10] lg:aspect-[16/8.6]">
          {!bannerError ? (
            <img
              src={AUDIUM_CONTENT.hero.asset}
              alt="Audium stacked warm cream podcast folders surrounded by concentric coral broadcast waves on a deep slate background"
              className="h-full w-full object-cover object-[78%_center] sm:object-right"
              referrerPolicy="no-referrer"
              onError={() => setBannerError(true)}
            />
          ) : (
            <div
              className="h-full w-full"
              style={{
                background:
                  'radial-gradient(circle at 75% 50%, rgba(241,93,81,0.32) 0%, rgba(47,88,106,0.96) 55%, #1F3D4B 100%)',
              }}
            />
          )}

          {/* Measured contrast scrim for crisp copy legibility on every viewport */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(95deg, rgba(22,42,52,0.94) 0%, rgba(31,58,70,0.82) 48%, rgba(47,88,106,0.18) 80%, rgba(47,88,106,0.04) 100%)',
            }}
          />

          {/* Mobile bottom contrast layer so headline reads cleanly over vertical crop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 sm:hidden"
            style={{
              background:
                'linear-gradient(180deg, rgba(22,42,52,0.35) 0%, rgba(22,42,52,0.88) 45%, rgba(22,42,52,0.96) 100%)',
            }}
          />

          <div className="absolute inset-0 flex items-end p-6 sm:items-center sm:p-10 lg:p-14">
            <div className="max-w-[580px]">
              <img
                src="/assets/audium/audium_icon.svg"
                alt="Audium app icon"
                width={52}
                height={52}
                className="mb-5 h-12 w-12 rounded-[13px] shadow-md sm:mb-6 sm:h-[52px] sm:w-[52px]"
                referrerPolicy="no-referrer"
              />
              <h1
                className="font-display font-bold leading-[1.08] tracking-[-0.025em] text-[#F6F5F1]"
                style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.6rem)' }}
              >
                {AUDIUM_CONTENT.hero.headline}
              </h1>
              <p className="mt-4 max-w-[49ch] text-[15px] leading-[1.6] text-[#DCE6EA] sm:mt-5 sm:text-[16.5px]">
                {AUDIUM_CONTENT.hero.subheadline}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8">
                <a
                  href={AUDIUM_CONTENT.cta.primaryHref}
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-[14px] px-5 py-2.5 text-sm font-semibold text-white transition-transform duration-150 hover:-translate-y-px active:translate-y-0"
                  style={{ backgroundColor: '#D94338' }}
                >
                  <span>{AUDIUM_CONTENT.cta.primaryLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={AUDIUM_CONTENT.cta.secondaryHref}
                  className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap rounded-[14px] border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-[#F6F5F1] backdrop-blur-sm transition-colors duration-150 hover:bg-white/20"
                >
                  {AUDIUM_CONTENT.cta.secondaryLabel}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quiet metadata strip with unboxed typographic separators */}
      <div
        className="mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-b pb-6 text-[13.5px]"
        style={{
          borderColor: 'var(--color-border)',
          color: 'var(--color-text-muted)',
        }}
      >
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <span>Android (minSdk 24–37)</span>
          <span aria-hidden="true" className="opacity-50">
            ·
          </span>
          <span>Android Auto compatible</span>
          <span aria-hidden="true" className="opacity-50">
            ·
          </span>
          <span>No account required</span>
          <span aria-hidden="true" className="opacity-50">
            ·
          </span>
          <span>OPML import &amp; export</span>
        </div>

        <p className="tabular-nums text-[13px]">
          Previewing <span style={{ color: 'var(--color-text)' }}>{activeThemeMeta.surfaceLabel}</span> ({activeThemeMeta.bgHex})
        </p>
      </div>
    </section>
  );
}

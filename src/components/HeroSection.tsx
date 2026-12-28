import { useState } from 'react';
import { Moon, Sun, ArrowRight } from 'lucide-react';
import { AUDIUM_CONTENT, THEME_OPTIONS, type ThemeMode } from '../data/audium';

interface HeroSectionProps {
  theme: ThemeMode;
  onThemeChange: (next: ThemeMode) => void;
}

export function HeroSection({ theme, onThemeChange }: HeroSectionProps) {
  const [bannerError, setBannerError] = useState(false);

  return (
    <section id="top" className="mx-auto max-w-[1200px] px-6 pb-16 pt-8 lg:px-8 lg:pb-24 lg:pt-10">
      {/* Compact Light / Dark toggle toolbar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <p
          className="text-sm font-medium"
          style={{ color: 'var(--color-text-muted)' }}
        >
          {AUDIUM_CONTENT.hero.eyebrow}
        </p>

        <div
          role="group"
          aria-label="Choose page appearance"
          className="inline-flex items-center gap-1 rounded-[14px] border p-1"
          style={{
            backgroundColor: 'var(--color-surface-low)',
            borderColor: 'var(--color-border)',
          }}
        >
          {THEME_OPTIONS.map((option) => {
            const active = theme === option.id;
            const Icon = option.id === 'light' ? Sun : Moon;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => onThemeChange(option.id)}
                aria-pressed={active}
                className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[10px] px-3.5 py-1.5 text-xs font-semibold transition-all duration-150"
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

      {/* Dominant 16:9 lifestyle hero banner */}
      <div
        className="relative overflow-hidden rounded-[24px] border sm:rounded-[32px]"
        style={{
          backgroundColor: '#24343B',
          borderColor: 'var(--color-border)',
        }}
      >
        <div className="relative aspect-[4/5] w-full sm:aspect-[16/10] lg:aspect-[16/8.6]">
          {!bannerError ? (
            <img
              src={AUDIUM_CONTENT.hero.asset}
              alt="Listener wearing wireless earbuds and smiling over morning coffee while browsing podcasts on his phone"
              className="h-full w-full object-cover object-[76%_24%] sm:object-right"
              referrerPolicy="no-referrer"
              onError={() => setBannerError(true)}
            />
          ) : (
            <div
              className="h-full w-full"
              style={{
                background:
                  'radial-gradient(circle at 75% 50%, rgba(241,93,81,0.28) 0%, rgba(47,88,106,0.96) 55%, #1F3D4B 100%)',
              }}
            />
          )}

          {/* Measured contrast scrim so headline reads crisply against the sunlit kitchen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(95deg, rgba(20,34,40,0.94) 0%, rgba(24,42,50,0.84) 42%, rgba(24,42,50,0.18) 70%, rgba(24,42,50,0.02) 100%)',
            }}
          />

          {/* Mobile bottom contrast layer */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 sm:hidden"
            style={{
              background:
                'linear-gradient(180deg, rgba(20,34,40,0.25) 0%, rgba(20,34,40,0.86) 46%, rgba(20,34,40,0.96) 100%)',
            }}
          />

          <div className="absolute inset-0 flex items-end p-6 sm:items-center sm:p-10 lg:p-14">
            <div className="max-w-[540px]">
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
                style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.5rem)' }}
              >
                {AUDIUM_CONTENT.hero.headline}
              </h1>
              <p className="mt-4 max-w-[45ch] text-[15px] leading-[1.6] text-[#E4ECEF] sm:mt-5 sm:text-[16.5px]">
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
                  className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap rounded-[14px] border border-white/30 bg-white/12 px-5 py-2.5 text-sm font-semibold text-[#F6F5F1] backdrop-blur-sm transition-colors duration-150 hover:bg-white/22"
                >
                  {AUDIUM_CONTENT.cta.secondaryLabel}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quiet listener-friendly highlights strip */}
      <div
        className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 border-b pb-6 text-[13.5px]"
        style={{
          borderColor: 'var(--color-border)',
          color: 'var(--color-text-muted)',
        }}
      >
        <span>Made for Android</span>
        <span aria-hidden="true" className="opacity-50">
          ·
        </span>
        <span>Works with Android Auto</span>
        <span aria-hidden="true" className="opacity-50">
          ·
        </span>
        <span>No account needed</span>
        <span aria-hidden="true" className="opacity-50">
          ·
        </span>
        <span>Free of ads &amp; tracking</span>
      </div>
    </section>
  );
}

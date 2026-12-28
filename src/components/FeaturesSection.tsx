import { useState } from 'react';
import { Home, Folder, Compass, Library, Download, Check } from 'lucide-react';
import { AUDIUM_CONTENT } from '../data/audium';

const TAB_ICONS: Record<string, typeof Home> = {
  Home,
  Folders: Folder,
  Discover: Compass,
  Shows: Library,
  Downloads: Download,
};

export function FeaturesSection() {
  const [activeTab, setActiveTab] = useState(AUDIUM_CONTENT.screens[0].tab);
  const currentScreen =
    AUDIUM_CONTENT.screens.find((s) => s.tab === activeTab) ?? AUDIUM_CONTENT.screens[0];

  const featuredItems = AUDIUM_CONTENT.highlights.slice(0, 2);
  const standardItems = AUDIUM_CONTENT.highlights.slice(2);

  return (
    <section
      id="features"
      className="mx-auto max-w-[1200px] px-6 py-16 lg:px-8 lg:py-24"
    >
      <div className="mb-12 max-w-[660px]">
        <p
          className="text-sm font-semibold"
          style={{ color: 'var(--color-primary)' }}
        >
          Core capabilities
        </p>
        <h2
          className="mt-2 font-display font-bold leading-[1.15] tracking-[-0.02em]"
          style={{
            fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
            color: 'var(--color-text)',
          }}
        >
          Built around calm focus, fast scanning, and real ownership.
        </h2>
        <p
          className="mt-3 text-[16px] leading-[1.6]"
          style={{ color: 'var(--color-text-muted)' }}
        >
          {AUDIUM_CONTENT.shortDescription}
        </p>
      </div>

      {/* Featured asymmetric pair */}
      <div className="grid gap-5 md:grid-cols-2">
        {featuredItems.map((item, idx) => (
          <article
            key={item.title}
            className="flex flex-col justify-between rounded-[24px] border p-7 transition-colors duration-200 lg:p-9"
            style={{
              backgroundColor: 'var(--color-surface-low)',
              borderColor: 'var(--color-border)',
            }}
          >
            <div>
              <p
                className="tabular-nums text-xs font-semibold"
                style={{ color: 'var(--color-text-muted)' }}
              >
                0{idx + 1}. {item.eyebrow}
              </p>
              <h3
                className="mt-3 font-display text-[24px] font-bold leading-[1.2] tracking-[-0.015em]"
                style={{ color: 'var(--color-text)' }}
              >
                {item.title}
              </h3>
              <p
                className="mt-3 text-[15.5px] leading-[1.62]"
                style={{ color: 'var(--color-text-muted)' }}
              >
                {item.description}
              </p>
            </div>

            {idx === 0 ? (
              <div className="mt-7 flex flex-wrap items-center gap-3 text-sm font-medium">
                <span style={{ color: 'var(--color-primary)' }}>12 folder icons</span>
                <span aria-hidden="true" style={{ color: 'var(--color-border)' }}>
                  /
                </span>
                <span style={{ color: 'var(--color-primary)' }}>10 color themes</span>
                <span aria-hidden="true" style={{ color: 'var(--color-border)' }}>
                  /
                </span>
                <span style={{ color: 'var(--color-unread)' }}>Coral unread badges</span>
              </div>
            ) : (
              <div className="mt-7">
                <svg
                  viewBox="0 0 280 20"
                  className="h-5 w-full max-w-[260px]"
                  role="img"
                  aria-label="Squiggly active playback progress indicator"
                >
                  <path
                    d="M2 10 Q10 3, 18 10 T34 10 T50 10 T66 10 T82 10 T98 10 T114 10 T130 10 T146 10 T162 10"
                    fill="none"
                    stroke="var(--color-primary)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    className="squiggly-active"
                  />
                  <line
                    x1="168"
                    y1="10"
                    x2="274"
                    y2="10"
                    stroke="var(--color-border)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <circle cx="164" cy="10" r="5" fill="var(--color-unread)" />
                </svg>
              </div>
            )}
          </article>
        ))}
      </div>

      {/* Remaining 6 highlights separated with generous whitespace & hairlines */}
      <div className="mt-10 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
        {standardItems.map((item, idx) => (
          <article
            key={item.title}
            className="border-t pt-6"
            style={{ borderColor: 'var(--color-border)' }}
          >
            <p
              className="tabular-nums text-xs font-semibold"
              style={{ color: 'var(--color-text-muted)' }}
            >
              0{idx + 3}. {item.eyebrow}
            </p>
            <h3
              className="mt-2 font-display text-[19px] font-semibold leading-[1.3] tracking-[-0.01em]"
              style={{ color: 'var(--color-text)' }}
            >
              {item.title}
            </h3>
            <p
              className="mt-2.5 text-[14.5px] leading-[1.6]"
              style={{ color: 'var(--color-text-muted)' }}
            >
              {item.description}
            </p>
          </article>
        ))}
      </div>

      {/* Interactive 5-tab navigation walkthrough */}
      <div
        className="mt-16 rounded-[24px] border p-6 sm:p-8 lg:p-10"
        style={{
          backgroundColor: 'var(--color-surface-low)',
          borderColor: 'var(--color-border)',
        }}
      >
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[540px]">
            <p
              className="text-sm font-semibold"
              style={{ color: 'var(--color-primary)' }}
            >
              Customizable bottom bar
            </p>
            <h3
              className="mt-1.5 font-display text-[24px] font-bold tracking-[-0.015em]"
              style={{ color: 'var(--color-text)' }}
            >
              Five views, arranged for your thumb.
            </h3>
            <p
              className="mt-2 text-[15px] leading-[1.58]"
              style={{ color: 'var(--color-text-muted)' }}
            >
              Keep anywhere from 2 to 5 tabs visible in Settings and reorder them anytime. Tap a destination below to inspect what lives there.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Audium navigation tabs"
            className="flex flex-wrap gap-1.5 rounded-[16px] border p-1.5"
            style={{
              backgroundColor: 'var(--color-surface-container)',
              borderColor: 'var(--color-border)',
            }}
          >
            {AUDIUM_CONTENT.screens.map((screen) => {
              const Icon = TAB_ICONS[screen.tab] ?? Home;
              const isSelected = activeTab === screen.tab;
              return (
                <button
                  key={screen.tab}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(screen.tab)}
                  className="inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-[11px] px-3.5 py-2 text-sm font-semibold transition-all duration-150"
                  style={{
                    backgroundColor: isSelected ? 'var(--color-primary-container)' : 'transparent',
                    color: isSelected
                      ? 'var(--color-on-primary-container)'
                      : 'var(--color-text-muted)',
                  }}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{screen.tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          role="tabpanel"
          className="mt-8 grid gap-6 border-t pt-7 md:grid-cols-12"
          style={{ borderColor: 'var(--color-border)' }}
        >
          <div className="md:col-span-6">
            <h4
              className="font-display text-[20px] font-semibold"
              style={{ color: 'var(--color-text)' }}
            >
              {currentScreen.tab}
            </h4>
            <p
              className="mt-2.5 text-[15.5px] leading-[1.62]"
              style={{ color: 'var(--color-text-muted)' }}
            >
              {currentScreen.summary}
            </p>
          </div>

          <ul className="space-y-3 md:col-span-6">
            {currentScreen.detailPoints.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 text-[14.5px] leading-[1.5]"
                style={{ color: 'var(--color-text)' }}
              >
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0"
                  style={{ color: 'var(--color-primary)' }}
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

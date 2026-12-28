import { useState } from 'react';
import { Folder } from 'lucide-react';
import { FOLDER_COLORS, type ThemeMode } from '../data/audium';

interface FolderColorsSectionProps {
  theme: ThemeMode;
}

export function FolderColorsSection({ theme }: FolderColorsSectionProps) {
  const [selectedKey, setSelectedKey] = useState(FOLDER_COLORS[6].key);
  const [imgError, setImgError] = useState(false);

  const isDarkSurface = theme === 'dark' || theme === 'true-black';
  const selected =
    FOLDER_COLORS.find((swatch) => swatch.key === selectedKey) ?? FOLDER_COLORS[0];

  const activeTint = isDarkSurface ? selected.darkTint : selected.lightTint;
  const activeContainer = isDarkSurface ? selected.darkContainer : selected.lightContainer;

  return (
    <section
      id="colors"
      className="border-y"
      style={{
        backgroundColor: 'var(--color-surface-low)',
        borderColor: 'var(--color-border)',
      }}
    >
      <div className="mx-auto max-w-[1200px] px-6 py-16 lg:px-8 lg:py-24">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: copy, 10 adaptive swatches, and interactive live preview card */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p
                className="text-sm font-semibold"
                style={{ color: 'var(--color-primary)' }}
              >
                Ten topic palettes
              </p>
              <h2
                className="mt-2 font-display font-bold leading-[1.15] tracking-[-0.02em]"
                style={{
                  fontSize: 'clamp(1.75rem, 3vw, 2.4rem)',
                  color: 'var(--color-text)',
                }}
              >
                Color-code every topic across light and dark modes.
              </h2>
              <p
                className="mt-3 max-w-[54ch] text-[15.5px] leading-[1.6]"
                style={{ color: 'var(--color-text-muted)' }}
              >
                Every folder palette ships with calibrated tint and container pairings for Light, Dark, and True Black surfaces. Select a swatch to preview how it pairs with Audium&apos;s coral unread badge.
              </p>

              {/* 10 folder color swatch buttons */}
              <div
                role="radiogroup"
                aria-label="Folder color swatches"
                className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-5"
              >
                {FOLDER_COLORS.map((swatch) => {
                  const tint = isDarkSurface ? swatch.darkTint : swatch.lightTint;
                  const container = isDarkSurface
                    ? swatch.darkContainer
                    : swatch.lightContainer;
                  const active = swatch.key === selectedKey;

                  return (
                    <button
                      key={swatch.key}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setSelectedKey(swatch.key)}
                      className="flex min-h-[48px] items-center gap-2.5 rounded-[14px] border px-3 py-2.5 text-left transition-all duration-150"
                      style={{
                        backgroundColor: active ? container : 'var(--color-bg)',
                        borderColor: active ? tint : 'var(--color-border)',
                      }}
                    >
                      <span
                        className="h-4 w-4 shrink-0 rounded-full border border-black/10"
                        style={{ backgroundColor: tint }}
                        aria-hidden="true"
                      />
                      <span
                        className="truncate text-[13px] font-semibold"
                        style={{ color: active ? tint : 'var(--color-text)' }}
                      >
                        {swatch.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live selected swatch preview strip */}
            <div
              className="mt-8 flex flex-col justify-between gap-5 rounded-[20px] border p-5 sm:flex-row sm:items-center sm:p-6"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-border)',
              }}
            >
              <div className="flex items-center gap-4">
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] transition-colors duration-200"
                  style={{ backgroundColor: activeContainer, color: activeTint }}
                >
                  <Folder className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <div className="flex items-center gap-2.5">
                    <span
                      className="font-display text-[17px] font-semibold"
                      style={{ color: 'var(--color-text)' }}
                    >
                      {selected.sampleTopic}
                    </span>
                    <span
                      className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 tabular-nums text-[11px] font-bold text-white"
                      style={{ backgroundColor: 'var(--color-unread)' }}
                      aria-label={`${selected.sampleCount} unread episodes`}
                    >
                      {selected.sampleCount}
                    </span>
                  </div>
                  <p
                    className="mt-0.5 text-[13.5px]"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    {selected.sampleShow} · {selected.label} folder
                  </p>
                </div>
              </div>

              <div
                className="flex items-center gap-5 tabular-nums text-xs font-medium"
                style={{ color: 'var(--color-text-muted)' }}
              >
                <div>
                  <span className="block opacity-75">Tint</span>
                  <span style={{ color: 'var(--color-text)' }}>{activeTint}</span>
                </div>
                <div>
                  <span className="block opacity-75">Container</span>
                  <span style={{ color: 'var(--color-text)' }}>{activeContainer}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: real in-app folder illustration framed as an editorial plate */}
          <div className="lg:col-span-5">
            <div
              className="flex h-full flex-col justify-between overflow-hidden rounded-[24px] border p-5 sm:p-6"
              style={{
                backgroundColor: 'var(--color-plate-bg)',
                borderColor: 'var(--color-plate-ring)',
              }}
            >
              <div className="flex flex-1 items-center justify-center py-4">
                {!imgError ? (
                  <img
                    src="/assets/audium/illustration_folders.jpg"
                    alt="Audium in-app illustration of layered teal, sage, and cream podcast folders"
                    className="h-auto w-full rounded-[16px] object-contain"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <div className="flex aspect-[4/3] w-full items-center justify-center rounded-[16px] bg-[#E9E8E3] text-[#2F586A]">
                    <Folder className="h-14 w-14 opacity-70" aria-hidden="true" />
                  </div>
                )}
              </div>
              <p className="mt-2 text-center text-[12.5px] font-medium text-[#49575D]">
                Original in-app illustration · Folder library empty state
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

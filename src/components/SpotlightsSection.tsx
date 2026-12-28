import { useState } from 'react';
import { CarFront, Download, Check } from 'lucide-react';

const AUTO_POINTS = [
  'Exact custom folder order mirrors from your phone to the dashboard.',
  'Newest-first unlistened episode queues reduce scrolling while driving.',
  'One-tap Mark Listened & Remove clears finished shows instantly.',
  'Built on native Android Media3 MediaLibraryService.',
];

const OFFLINE_POINTS = [
  'Download individual episodes for flights, subways, and dead zones.',
  'Enable Wi-Fi auto-download globally or only for chosen folders.',
  'Reclaim space with automatic cleanup or one-tap Clear Played.',
  'Import and export complete OPML files with folder groupings preserved.',
];

export function SpotlightsSection() {
  const [autoImgError, setAutoImgError] = useState(false);
  const [offlineImgError, setOfflineImgError] = useState(false);
  const [downloadsPlateError, setDownloadsPlateError] = useState(false);

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-16 lg:px-8 lg:py-24">
      {/* Android Auto Spotlight */}
      <section
        id="android-auto"
        className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12"
      >
        <div className="lg:col-span-7">
          <div
            className="h-full overflow-hidden rounded-[24px] border"
            style={{
              backgroundColor: 'var(--color-plate-bg)',
              borderColor: 'var(--color-plate-ring)',
            }}
          >
            {!autoImgError ? (
              <img
                src="/assets/audium/audium_auto_feature.jpg"
                alt="Editorial artwork of a winding slate road leading into concentric coral broadcast waves over warm cream hills"
                className="aspect-[16/9] h-full w-full object-cover"
                referrerPolicy="no-referrer"
                onError={() => setAutoImgError(true)}
              />
            ) : (
              <div className="flex aspect-[16/9] h-full w-full items-center justify-center bg-[#EDECE8] text-[#2F586A]">
                <CarFront className="h-14 w-14 opacity-70" aria-hidden="true" />
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col justify-center lg:col-span-5">
          <p
            className="text-sm font-semibold"
            style={{ color: 'var(--color-primary)' }}
          >
            Android Auto
          </p>
          <h2
            className="mt-2 font-display font-bold leading-[1.15] tracking-[-0.02em]"
            style={{
              fontSize: 'clamp(1.7rem, 2.8vw, 2.3rem)',
              color: 'var(--color-text)',
            }}
          >
            Your folder queues, straight on the dashboard.
          </h2>
          <p
            className="mt-3 text-[15.5px] leading-[1.62]"
            style={{ color: 'var(--color-text-muted)' }}
          >
            Plug in or connect wirelessly and every topic shelf you arranged appears in the exact same order—no deep menus or hunting for the next episode at a red light.
          </p>

          <ul className="mt-6 space-y-3">
            {AUTO_POINTS.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 text-[14.5px] leading-[1.52]"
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
      </section>

      {/* Hairline divider between spotlights */}
      <hr
        className="my-16 border-0 border-t lg:my-24"
        style={{ borderColor: 'var(--color-border)' }}
      />

      {/* Offline Downloads & OPML Spotlight */}
      <section
        id="offline"
        className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12"
      >
        <div className="order-2 flex flex-col justify-center lg:order-1 lg:col-span-5">
          <p
            className="text-sm font-semibold"
            style={{ color: 'var(--color-primary)' }}
          >
            Offline downloads &amp; OPML
          </p>
          <h2
            className="mt-2 font-display font-bold leading-[1.15] tracking-[-0.02em]"
            style={{
              fontSize: 'clamp(1.7rem, 2.8vw, 2.3rem)',
              color: 'var(--color-text)',
            }}
          >
            Listen off-grid. Leave anytime with your library intact.
          </h2>
          <p
            className="mt-3 text-[15.5px] leading-[1.62]"
            style={{ color: 'var(--color-text-muted)' }}
          >
            Your podcast library belongs to you, not a proprietary cloud. Queue episodes for offline commutes and move entire folder hierarchies in or out using standard OPML.
          </p>

          <ul className="mt-6 space-y-3">
            {OFFLINE_POINTS.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 text-[14.5px] leading-[1.52]"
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

        <div className="order-1 grid gap-5 sm:grid-cols-2 lg:order-2 lg:col-span-7 lg:grid-cols-12">
          <div
            className="overflow-hidden rounded-[24px] border sm:col-span-1 lg:col-span-8"
            style={{
              backgroundColor: 'var(--color-plate-bg)',
              borderColor: 'var(--color-plate-ring)',
            }}
          >
            {!offlineImgError ? (
              <img
                src="/assets/audium/audium_offline_feature.jpg"
                alt="Editorial artwork of a slate offline download badge encircled by coral rings inside a warm cream cloud"
                className="aspect-[16/10] h-full w-full object-cover"
                referrerPolicy="no-referrer"
                onError={() => setOfflineImgError(true)}
              />
            ) : (
              <div className="flex aspect-[16/10] h-full w-full items-center justify-center bg-[#EDECE8] text-[#2F586A]">
                <Download className="h-12 w-12 opacity-70" aria-hidden="true" />
              </div>
            )}
          </div>

          <div
            className="flex flex-col justify-between overflow-hidden rounded-[24px] border p-4 sm:col-span-1 lg:col-span-4"
            style={{
              backgroundColor: 'var(--color-plate-bg)',
              borderColor: 'var(--color-plate-ring)',
            }}
          >
            <div className="flex flex-1 items-center justify-center">
              {!downloadsPlateError ? (
                <img
                  src="/assets/audium/illustration_downloads.jpg"
                  alt="Audium in-app illustration for offline downloads empty state"
                  className="h-auto w-full rounded-[14px] object-contain"
                  referrerPolicy="no-referrer"
                  onError={() => setDownloadsPlateError(true)}
                />
              ) : (
                <Download className="h-10 w-10 text-[#2F586A] opacity-60" aria-hidden="true" />
              )}
            </div>
            <p className="mt-2 text-center text-[12px] font-medium text-[#49575D]">
              In-app Downloads illustration
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

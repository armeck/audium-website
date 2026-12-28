import { useState } from 'react';
import { CarFront, Download, Check, Headphones } from 'lucide-react';

const AUTO_POINTS = [
  'Your folders appear on your car screen in the exact order you arranged them.',
  'Newest episodes show up first so you spend less time scrolling.',
  'Tap once to mark an episode finished and clear it from your queue.',
  'Works right out of the box when you connect to Android Auto.',
];

const OFFLINE_POINTS = [
  'Save episodes for flights, train rides, and spotty cell coverage.',
  'Automatically grab new episodes on Wi-Fi for the folders you choose.',
  'Clear out finished downloads in a single tap whenever you want space back.',
  'Bring your show list with you from another podcast app anytime.',
];

export function SpotlightsSection() {
  const [relaxError, setRelaxError] = useState(false);
  const [runError, setRunError] = useState(false);
  const [driveError, setDriveError] = useState(false);
  const [offlineImgError, setOfflineImgError] = useState(false);
  const [downloadsPlateError, setDownloadsPlateError] = useState(false);

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-16 lg:px-8 lg:py-24">
      {/* Everyday listening moments with real human photography */}
      <section className="mb-16 lg:mb-24">
        <div className="mb-10 max-w-[600px]">
          <p
            className="text-sm font-semibold"
            style={{ color: 'var(--color-primary)' }}
          >
            Built for your day
          </p>
          <h2
            className="mt-2 font-display font-bold leading-[1.15] tracking-[-0.02em]"
            style={{
              fontSize: 'clamp(1.7rem, 2.8vw, 2.3rem)',
              color: 'var(--color-text)',
            }}
          >
            Calm listening, wherever you happen to be.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <figure className="flex flex-col">
            <div
              className="overflow-hidden rounded-[24px] border"
              style={{ borderColor: 'var(--color-border)' }}
            >
              {!relaxError ? (
                <img
                  src="/src/assets/images/lifestyle_relaxing_headphones_1798477030110.jpg"
                  alt="Person relaxing peacefully in a sunlit cream armchair while listening to a podcast with over-ear headphones"
                  className="aspect-[4/3] w-full object-cover"
                  referrerPolicy="no-referrer"
                  onError={() => setRelaxError(true)}
                />
              ) : (
                <div
                  className="flex aspect-[4/3] w-full items-center justify-center"
                  style={{ backgroundColor: 'var(--color-surface-container)' }}
                >
                  <Headphones className="h-12 w-12 opacity-60" style={{ color: 'var(--color-primary)' }} aria-hidden="true" />
                </div>
              )}
            </div>
            <figcaption className="mt-4 px-1">
              <h3
                className="font-display text-[19px] font-semibold"
                style={{ color: 'var(--color-text)' }}
              >
                Unwind at home
              </h3>
              <p
                className="mt-1.5 text-[14.5px] leading-[1.58]"
                style={{ color: 'var(--color-text-muted)' }}
              >
                Settle in with your headphones and pick up your favorite long-form story right where you paused it last night.
              </p>
            </figcaption>
          </figure>

          <figure className="flex flex-col">
            <div
              className="overflow-hidden rounded-[24px] border"
              style={{ borderColor: 'var(--color-border)' }}
            >
              {!runError ? (
                <img
                  src="/src/assets/images/lifestyle_solo_runner_1798477045502.jpg"
                  alt="Runner jogging along a peaceful lakeside boardwalk in morning light while wearing wireless earbuds"
                  className="aspect-[4/3] w-full object-cover object-center"
                  referrerPolicy="no-referrer"
                  onError={() => setRunError(true)}
                />
              ) : (
                <div
                  className="flex aspect-[4/3] w-full items-center justify-center"
                  style={{ backgroundColor: 'var(--color-surface-container)' }}
                >
                  <Headphones className="h-12 w-12 opacity-60" style={{ color: 'var(--color-primary)' }} aria-hidden="true" />
                </div>
              )}
            </div>
            <figcaption className="mt-4 px-1">
              <h3
                className="font-display text-[19px] font-semibold"
                style={{ color: 'var(--color-text)' }}
              >
                Move without interruptions
              </h3>
              <p
                className="mt-1.5 text-[14.5px] leading-[1.58]"
                style={{ color: 'var(--color-text-muted)' }}
              >
                Download episodes before you lace up so your run, walk, or gym session keeps going even when signal drops.
              </p>
            </figcaption>
          </figure>
        </div>
      </section>

      <hr
        className="my-16 border-0 border-t lg:my-24"
        style={{ borderColor: 'var(--color-border)' }}
      />

      {/* Android Auto Spotlight with coastal commute lifestyle photo */}
      <section
        id="android-auto"
        className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12"
      >
        <div className="lg:col-span-7">
          <div
            className="h-full overflow-hidden rounded-[24px] border"
            style={{ borderColor: 'var(--color-border)' }}
          >
            {!driveError ? (
              <img
                src="/src/assets/images/lifestyle_driving_fixed_1798478379685.jpg"
                alt="Driver cruising along a sunlit coastal highway at golden hour with a dark podcast player on the dashboard screen"
                className="aspect-[16/9] h-full w-full object-cover"
                referrerPolicy="no-referrer"
                onError={() => setDriveError(true)}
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
            Your favorite folders, right on the dashboard.
          </h2>
          <p
            className="mt-3 text-[15.5px] leading-[1.62]"
            style={{ color: 'var(--color-text-muted)' }}
          >
            Connect your phone and every folder you organized is ready for the road—easy to glance at, easy to tap, and safe for your commute.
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

      <hr
        className="my-16 border-0 border-t lg:my-24"
        style={{ borderColor: 'var(--color-border)' }}
      />

      {/* Offline Listening Spotlight */}
      <section
        id="offline"
        className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12"
      >
        <div className="order-2 flex flex-col justify-center lg:order-1 lg:col-span-5">
          <p
            className="text-sm font-semibold"
            style={{ color: 'var(--color-primary)' }}
          >
            Offline listening
          </p>
          <h2
            className="mt-2 font-display font-bold leading-[1.15] tracking-[-0.02em]"
            style={{
              fontSize: 'clamp(1.7rem, 2.8vw, 2.3rem)',
              color: 'var(--color-text)',
            }}
          >
            Listen offline. Keep your library yours.
          </h2>
          <p
            className="mt-3 text-[15.5px] leading-[1.62]"
            style={{ color: 'var(--color-text-muted)' }}
          >
            Save episodes for travel before you step out the door. And if you ever switch phones or try another player, you can take your entire show list right along with you.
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
                alt="Minimal offline download badge encircled by coral rings inside a soft cloud"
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
                  alt="Artwork from Audium's Downloads screen"
                  className="h-auto w-full rounded-[14px] object-contain"
                  referrerPolicy="no-referrer"
                  onError={() => setDownloadsPlateError(true)}
                />
              ) : (
                <Download className="h-10 w-10 text-[#2F586A] opacity-60" aria-hidden="true" />
              )}
            </div>
            <p className="mt-2 text-center text-[12px] font-medium text-[#49575D]">
              Downloads artwork from the app
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

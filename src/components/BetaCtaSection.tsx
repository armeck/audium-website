import { ArrowUpRight, Download } from 'lucide-react';
import { AUDIUM_CONTENT, GITHUB_RELEASES_URL, GITHUB_REPO_URL } from '../data/audium';

export function BetaCtaSection() {
  return (
    <section
      id="download"
      className="mx-auto max-w-[1200px] px-6 pb-20 pt-4 lg:px-8 lg:pb-28"
    >
      <div
        className="overflow-hidden rounded-[28px] border px-6 py-12 sm:px-10 sm:py-14 lg:flex lg:items-center lg:justify-between lg:gap-12 lg:px-14"
        style={{
          backgroundColor: '#2F586A',
          borderColor: 'var(--color-border)',
        }}
      >
        <div className="max-w-[560px]">
          <div className="flex items-center gap-3">
            <img
              src="/assets/audium/audium_icon.svg"
              alt="Audium app icon"
              width={40}
              height={40}
              className="h-10 w-10 rounded-[10px]"
              referrerPolicy="no-referrer"
            />
            <span className="text-sm font-medium text-[#DCE6EA]">
              Android · minSdk 24–37
            </span>
          </div>
          <h2
            className="mt-4 font-display font-bold leading-[1.15] tracking-[-0.02em] text-[#F6F5F1]"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.45rem)' }}
          >
            {AUDIUM_CONTENT.tagline}
          </h2>
          <p className="mt-3 text-[15.5px] leading-[1.6] text-[#DCE6EA]">
            Download the latest APK directly from GitHub Releases, or browse the source code and updates in the repository.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:mt-0 lg:shrink-0 lg:flex-col xl:flex-row">
          <a
            href={GITHUB_RELEASES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[14px] px-5 py-2.5 text-sm font-semibold text-white transition-transform duration-150 hover:-translate-y-px active:translate-y-0"
            style={{ backgroundColor: '#D94338' }}
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download APK on GitHub</span>
          </a>

          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[14px] border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-[#F6F5F1] transition-colors duration-150 hover:bg-white/20"
          >
            <span>View Repository</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

import { AudiumMonochromeMark } from './AudiumMonochromeMark';
import { GITHUB_REPO_URL } from '../data/audium';

export function Footer() {
  return (
    <footer
      className="border-t"
      style={{
        backgroundColor: 'var(--color-surface-low)',
        borderColor: 'var(--color-border)',
      }}
    >
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-6 py-10 sm:flex-row sm:items-center lg:px-8">
        <div className="flex items-center gap-2.5">
          <AudiumMonochromeMark className="h-7 w-7 text-[var(--color-text)]" />
          <span
            className="font-display text-[16px] font-bold tracking-tight"
            style={{ color: 'var(--color-text)' }}
          >
            Audium
          </span>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13.5px] font-medium"
          style={{ color: 'var(--color-text-muted)' }}
        >
          <a href="#features" className="hover:underline underline-offset-4">
            Features
          </a>
          <a href="#colors" className="hover:underline underline-offset-4">
            Colors
          </a>
          <a href="#android-auto" className="hover:underline underline-offset-4">
            Android Auto
          </a>
          <a href="#gallery" className="hover:underline underline-offset-4">
            Gallery
          </a>
          <a href="#privacy" className="hover:underline underline-offset-4">
            Privacy
          </a>
          <a href="#faq" className="hover:underline underline-offset-4">
            FAQ
          </a>
          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline underline-offset-4"
          >
            GitHub
          </a>
        </nav>

        <p
          className="text-[13px]"
          style={{ color: 'var(--color-text-muted)' }}
        >
          &copy; {new Date().getFullYear()} Audium
        </p>
      </div>
    </footer>
  );
}

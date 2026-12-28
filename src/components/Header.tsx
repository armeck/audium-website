import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#features', label: 'Features' },
  { href: '#colors', label: 'Colors' },
  { href: '#android-auto', label: 'Android Auto' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#faq', label: 'FAQ' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md transition-colors duration-200"
      style={{
        backgroundColor: 'var(--color-header-bg)',
        borderColor: 'var(--color-border)',
      }}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Brand mark + single-line wordmark */}
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:rounded-lg"
          aria-label="Audium home"
        >
          <img
            src="/assets/audium/audium_icon.svg"
            alt=""
            width={28}
            height={28}
            className="h-7 w-7 rounded-[7px]"
            referrerPolicy="no-referrer"
          />
          <span
            className="font-display text-lg font-bold tracking-tight"
            style={{ color: 'var(--color-text)' }}
          >
            Audium
          </span>
        </a>

        {/* Zone 2: Concise single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 text-sm font-medium md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap underline-offset-4 transition-colors duration-150 hover:underline"
              style={{ color: 'var(--color-text-muted)' }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#download"
            className="hidden shrink-0 whitespace-nowrap rounded-[14px] px-4 py-2 text-sm font-semibold transition-transform duration-150 hover:-translate-y-px active:translate-y-0 sm:inline-flex"
            style={{
              backgroundColor: 'var(--color-primary)',
              color: 'var(--color-on-primary)',
            }}
          >
            Download APK
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[12px] md:hidden"
            style={{
              color: 'var(--color-text)',
              backgroundColor: menuOpen ? 'var(--color-surface-container)' : 'transparent',
            }}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t px-6 pb-5 pt-3 md:hidden"
          style={{
            backgroundColor: 'var(--color-bg)',
            borderColor: 'var(--color-border)',
          }}
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center text-[15px] font-medium"
                style={{ color: 'var(--color-text)' }}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#download"
              onClick={() => setMenuOpen(false)}
              className="mt-3 flex min-h-[44px] items-center justify-center rounded-[14px] px-4 py-2.5 text-sm font-semibold"
              style={{
                backgroundColor: 'var(--color-primary)',
                color: 'var(--color-on-primary)',
              }}
            >
              Download APK on GitHub
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

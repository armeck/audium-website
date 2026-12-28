import { useState } from 'react';
import { ChevronDown, ShieldCheck, Check } from 'lucide-react';
import { AUDIUM_CONTENT } from '../data/audium';

export function PrivacyAndFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const specs = AUDIUM_CONTENT.privacyAndSpecs;

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-16 lg:px-8 lg:py-24">
      {/* Privacy Summary */}
      <section id="privacy" className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div
            className="inline-flex h-11 w-11 items-center justify-center rounded-[14px]"
            style={{
              backgroundColor: 'var(--color-primary-container)',
              color: 'var(--color-on-primary-container)',
            }}
          >
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2
            className="mt-4 font-display font-bold leading-[1.15] tracking-[-0.02em]"
            style={{
              fontSize: 'clamp(1.7rem, 2.8vw, 2.3rem)',
              color: 'var(--color-text)',
            }}
          >
            Your listening stays yours.
          </h2>
          <p
            className="mt-3 text-[15.5px] leading-[1.62]"
            style={{ color: 'var(--color-text-muted)' }}
          >
            Everything lives privately on your phone. No accounts to juggle, no ads interrupting your day, and no tracking of what you play.
          </p>

          <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5 border-t pt-6" style={{ borderColor: 'var(--color-border)' }}>
            <div>
              <dt className="text-xs font-medium" style={{ color: 'var(--color-text-muted)' }}>
                Account needed
              </dt>
              <dd className="mt-1 font-display text-[17px] font-semibold" style={{ color: 'var(--color-text)' }}>
                Never
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium" style={{ color: 'var(--color-text-muted)' }}>
                Ads or tracking
              </dt>
              <dd className="mt-1 font-display text-[17px] font-semibold" style={{ color: 'var(--color-text)' }}>
                None
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium" style={{ color: 'var(--color-text-muted)' }}>
                Files &amp; photos
              </dt>
              <dd className="mt-1 font-display text-[17px] font-semibold" style={{ color: 'var(--color-text)' }}>
                Not accessed
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium" style={{ color: 'var(--color-text-muted)' }}>
                Mic or location
              </dt>
              <dd className="mt-1 font-display text-[17px] font-semibold" style={{ color: 'var(--color-text)' }}>
                Never used
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-7">
          <div
            className="rounded-[24px] border p-6 sm:p-8"
            style={{
              backgroundColor: 'var(--color-surface-low)',
              borderColor: 'var(--color-border)',
            }}
          >
            <h3
              className="font-display text-[19px] font-semibold"
              style={{ color: 'var(--color-text)' }}
            >
              Only the basics your phone needs
            </h3>
            <p
              className="mt-1.5 text-[14px]"
              style={{ color: 'var(--color-text-muted)' }}
            >
              Audium asks for just three everyday permissions to play podcasts reliably.
            </p>

            <ul className="mt-6 divide-y" style={{ borderColor: 'var(--color-border)' }}>
              {specs.permissionsUsed.map((permission) => (
                <li
                  key={permission.name}
                  className="py-4 first:pt-0 last:pb-0"
                  style={{ borderColor: 'var(--color-border)' }}
                >
                  <div className="flex items-start gap-3">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0"
                      style={{ color: 'var(--color-primary)' }}
                      aria-hidden="true"
                    />
                    <div>
                      <p
                        className="text-[14.5px] font-semibold"
                        style={{ color: 'var(--color-text)' }}
                      >
                        {permission.name}
                      </p>
                      <p
                        className="mt-0.5 text-[14px] leading-[1.55]"
                        style={{ color: 'var(--color-text-muted)' }}
                      >
                        {permission.purpose}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div
              className="mt-6 flex flex-col gap-3 border-t pt-5 text-[13.5px] sm:flex-row sm:items-center sm:justify-between"
              style={{
                borderColor: 'var(--color-border)',
                color: 'var(--color-text-muted)',
              }}
            >
              <span>
                Library transfer: <strong className="font-medium" style={{ color: 'var(--color-text)' }}>{specs.opmlSupport}</strong>
              </span>
              <span className="shrink-0">
                In the car: <strong className="font-medium" style={{ color: 'var(--color-text)' }}>{specs.androidAuto}</strong>
              </span>
            </div>
          </div>
        </div>
      </section>

      <hr
        className="my-16 border-0 border-t lg:my-24"
        style={{ borderColor: 'var(--color-border)' }}
      />

      {/* Interactive FAQ Accordion */}
      <section id="faq" className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <p
            className="text-sm font-semibold"
            style={{ color: 'var(--color-primary)' }}
          >
            Questions
          </p>
          <h2
            className="mt-2 font-display font-bold leading-[1.15] tracking-[-0.02em]"
            style={{
              fontSize: 'clamp(1.7rem, 2.8vw, 2.3rem)',
              color: 'var(--color-text)',
            }}
          >
            Frequently asked questions
          </h2>
          <p
            className="mt-3 text-[15px] leading-[1.6]"
            style={{ color: 'var(--color-text-muted)' }}
          >
            Quick answers about privacy, moving your shows over, private podcasts, and driving with Audium.
          </p>
        </div>

        <div className="lg:col-span-8">
          <div
            className="divide-y border-y"
            style={{ borderColor: 'var(--color-border)' }}
          >
            {AUDIUM_CONTENT.faq.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const triggerId = `faq-trigger-${idx}`;

              return (
                <div key={item.question} style={{ borderColor: 'var(--color-border)' }}>
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex min-h-[60px] w-full items-center justify-between gap-4 py-5 text-left transition-colors"
                    >
                      <span
                        className="font-display text-[17px] font-semibold leading-[1.35]"
                        style={{ color: 'var(--color-text)' }}
                      >
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : 'rotate-0'
                        }`}
                        style={{ color: 'var(--color-primary)' }}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className="pb-5 pr-8 text-[15px] leading-[1.62]"
                      style={{ color: 'var(--color-text-muted)' }}
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

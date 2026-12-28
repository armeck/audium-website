import { useEffect, useRef, useState } from 'react';
import { Upload, X, RotateCcw } from 'lucide-react';
import { SCREENSHOT_SLOTS } from '../data/audium';

export function GallerySection() {
  const [previews, setPreviews] = useState<Record<string, string>>({});
  const [dragTarget, setDragTarget] = useState<string | null>(null);
  const inputRefs = useRef<Record<string, HTMLInputElement | null>>({});
  const objectUrlsRef = useRef<Record<string, string>>({});

  useEffect(() => {
    const urls = objectUrlsRef.current;
    return () => {
      Object.values(urls).forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  const handleFileForSlot = (slotId: string, file?: File | null) => {
    if (!file || !file.type.startsWith('image/')) return;
    if (objectUrlsRef.current[slotId]) {
      URL.revokeObjectURL(objectUrlsRef.current[slotId]);
    }
    const nextUrl = URL.createObjectURL(file);
    objectUrlsRef.current[slotId] = nextUrl;
    setPreviews((prev) => ({ ...prev, [slotId]: nextUrl }));
  };

  const handleClearSlot = (slotId: string) => {
    if (objectUrlsRef.current[slotId]) {
      URL.revokeObjectURL(objectUrlsRef.current[slotId]);
      delete objectUrlsRef.current[slotId];
    }
    setPreviews((prev) => {
      const next = { ...prev };
      delete next[slotId];
      return next;
    });
    const input = inputRefs.current[slotId];
    if (input) input.value = '';
  };

  const handleClearAll = () => {
    Object.values(objectUrlsRef.current).forEach((url) => URL.revokeObjectURL(url));
    objectUrlsRef.current = {};
    setPreviews({});
    Object.values(inputRefs.current).forEach((input) => {
      if (input) input.value = '';
    });
  };

  const loadedCount = Object.keys(previews).length;

  return (
    <section
      id="gallery"
      className="border-y"
      style={{
        backgroundColor: 'var(--color-surface-low)',
        borderColor: 'var(--color-border)',
      }}
    >
      <div className="mx-auto max-w-[1200px] px-6 py-16 lg:px-8 lg:py-24">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-[600px]">
            <p
              className="text-sm font-semibold"
              style={{ color: 'var(--color-primary)' }}
            >
              Screenshot gallery
            </p>
            <h2
              className="mt-2 font-display font-bold leading-[1.15] tracking-[-0.02em]"
              style={{
                fontSize: 'clamp(1.75rem, 3vw, 2.4rem)',
                color: 'var(--color-text)',
              }}
            >
              Six framed slots ready for real captures.
            </h2>
            <p
              className="mt-3 text-[15.5px] leading-[1.6]"
              style={{ color: 'var(--color-text-muted)' }}
            >
              Click or drop emulator PNG captures into any frame below to preview how your real app screenshots look across Light, Dark, and True Black themes before adding them to your repository.
            </p>
          </div>

          {loadedCount > 0 && (
            <button
              type="button"
              onClick={handleClearAll}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-[12px] border px-3.5 py-2 text-xs font-semibold transition-colors"
              style={{
                backgroundColor: 'var(--color-bg)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
              }}
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset previews ({loadedCount})</span>
            </button>
          )}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SCREENSHOT_SLOTS.map((slot) => {
            const previewUrl = previews[slot.id];
            const isDragging = dragTarget === slot.id;

            return (
              <figure key={slot.id} className="flex flex-col">
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragTarget(slot.id);
                  }}
                  onDragLeave={() => setDragTarget(null)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragTarget(null);
                    handleFileForSlot(slot.id, e.dataTransfer.files?.[0]);
                  }}
                  className="group relative aspect-[9/17] w-full overflow-hidden rounded-[26px] border p-2.5 transition-colors duration-150"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: isDragging
                      ? 'var(--color-primary)'
                      : 'var(--color-border)',
                  }}
                >
                  <input
                    ref={(el) => {
                      inputRefs.current[slot.id] = el;
                    }}
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    className="sr-only"
                    aria-label={`Upload preview for ${slot.filename}`}
                    onChange={(e) => handleFileForSlot(slot.id, e.target.files?.[0])}
                  />

                  {previewUrl ? (
                    <div className="relative h-full w-full overflow-hidden rounded-[18px]">
                      <img
                        src={previewUrl}
                        alt={`${slot.label} screenshot preview`}
                        className="h-full w-full object-cover object-top"
                      />
                      <button
                        type="button"
                        onClick={() => handleClearSlot(slot.id)}
                        aria-label={`Remove preview for ${slot.filename}`}
                        className="absolute right-2.5 top-2.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white transition-colors hover:bg-black"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => inputRefs.current[slot.id]?.click()}
                      className="flex h-full w-full flex-col items-center justify-between rounded-[18px] border border-dashed p-5 text-center transition-colors duration-150"
                      style={{
                        backgroundColor: isDragging
                          ? 'var(--color-primary-container)'
                          : 'var(--color-surface-container)',
                        borderColor: isDragging
                          ? 'var(--color-primary)'
                          : 'var(--color-border)',
                      }}
                    >
                      {/* Subtle phone earpiece guide */}
                      <span
                        className="h-1.5 w-14 rounded-full opacity-50"
                        style={{ backgroundColor: 'var(--color-border)' }}
                        aria-hidden="true"
                      />

                      <div className="flex flex-col items-center gap-3 px-2">
                        <div
                          className="flex h-11 w-11 items-center justify-center rounded-[12px]"
                          style={{
                            backgroundColor: 'var(--color-bg)',
                            color: 'var(--color-primary)',
                          }}
                        >
                          <Upload className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <p
                            className="font-display text-[15px] font-semibold"
                            style={{ color: 'var(--color-text)' }}
                          >
                            {slot.filename}
                          </p>
                          <p
                            className="mt-1 text-[12.5px]"
                            style={{ color: 'var(--color-text-muted)' }}
                          >
                            Drop PNG or click to preview
                          </p>
                        </div>
                      </div>

                      <p
                        className="text-[12px] font-medium"
                        style={{ color: 'var(--color-text-muted)' }}
                      >
                        Suggested capture · {slot.recommendedTheme}
                      </p>
                    </button>
                  )}
                </div>

                <figcaption className="mt-3.5 px-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <span
                      className="font-display text-[16px] font-semibold"
                      style={{ color: 'var(--color-text)' }}
                    >
                      {slot.label}
                    </span>
                    <span
                      className="text-[12px]"
                      style={{ color: 'var(--color-text-muted)' }}
                    >
                      {slot.recommendedTheme}
                    </span>
                  </div>
                  <p
                    className="mt-1 text-[13.5px] leading-[1.5]"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    {slot.caption}
                  </p>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}

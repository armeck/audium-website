interface AudiumMonochromeMarkProps {
  className?: string;
}

export function AudiumMonochromeMark({ className = 'w-6 h-6' }: AudiumMonochromeMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 108 108"
      className={className}
      role="img"
      aria-label="Audium mark"
    >
      <path
        d="M41.6 37.2 A17.8 17.8 0 0 1 66.4 37.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <path
        d="M45.7 41.4 A12.0 12.0 0 0 1 62.3 41.4"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <path
        d="M49.7 45.5 A6.2 6.2 0 0 1 58.3 45.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <path
        d="M51.8 51.2 L68.8 51.2 Q72.0 51.2 72.0 54.4 L72.0 55.2 L55.2 55.2 Q53.4 55.2 52.3 53.8 L50.6 51.6 Q51.1 51.2 51.8 51.2 Z"
        fill="currentColor"
      />
      <path
        d="M36.5 50.5 L45.6 50.5 Q47.4 50.5 48.6 51.9 L51.8 55.8 Q52.9 57.1 54.6 57.1 L71.5 57.1 Q75.0 57.1 75.0 60.6 L75.0 75.5 Q75.0 79.0 71.5 79.0 L36.5 79.0 Q33.0 79.0 33.0 75.5 L33.0 54.0 Q33.0 50.5 36.5 50.5 Z"
        fill="currentColor"
      />
    </svg>
  );
}

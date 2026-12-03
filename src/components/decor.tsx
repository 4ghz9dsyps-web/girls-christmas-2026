type IconProps = { className?: string };

export function Sparkle({ className }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M20 1.2 23.4 15.1 37.6 20 23.4 24.9 20 38.8 16.6 24.9 2.4 20 16.6 15.1Z"
      />
    </svg>
  );
}

export function Burst({ className }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M20 0l2.1 11.6L31.8 5.4 26.2 16.4 40 20l-13.8 3.6 5.6 11-9.7-6.2L20 40l-2.1-11.6L6.2 34.6l5.6-11L0 20l13.8-3.6L8.2 5.4l9.7 6.2Z"
      />
    </svg>
  );
}

export function MartiniIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 64 72" className={className} aria-hidden="true">
      <path
        d="M8 12h48L32 40Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path d="M32 40v14" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M20 56h24" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="32" cy="26" r="2.4" fill="currentColor" />
      <path
        d="M32 48c-7-7-16-5-16 2 6 1 11 0 16-2Z"
        fill="currentColor"
      />
      <path
        d="M32 48c7-7 16-5 16 2-6 1-11 0-16-2Z"
        fill="currentColor"
      />
      <circle cx="32" cy="49" r="2.3" fill="#fff8f1" />
    </svg>
  );
}

export function Bow({ className }: IconProps) {
  return (
    <svg viewBox="0 0 220 160" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="bow-satin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffe3f0" />
          <stop offset="28%" stopColor="#ff6aa6" />
          <stop offset="58%" stopColor="#e2186b" />
          <stop offset="100%" stopColor="#8d123f" />
        </linearGradient>
        <linearGradient id="bow-tail" x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stopColor="#ff7eb4" />
          <stop offset="100%" stopColor="#a01048" />
        </linearGradient>
      </defs>
      <path
        d="M108 72C96 30 20 16 14 62c-4 36 48 48 90 20Z"
        fill="url(#bow-satin)"
        stroke="#7a1038"
        strokeWidth="1.4"
      />
      <path
        d="M112 72c12-42 90-54 96-8 4 38-48 46-96 8Z"
        fill="url(#bow-satin)"
        stroke="#7a1038"
        strokeWidth="1.4"
      />
      <path
        d="M98 86c-24 18-52 46-66 66 24-8 42-34 58-54Z"
        fill="url(#bow-tail)"
        stroke="#7a1038"
        strokeWidth="1.4"
      />
      <path
        d="M122 86c24 20 54 46 72 64-26-8-46-32-64-52Z"
        fill="url(#bow-tail)"
        stroke="#7a1038"
        strokeWidth="1.4"
      />
      <path
        d="M46 50c22-12 46-4 56 14"
        fill="none"
        stroke="#fff"
        strokeOpacity="0.7"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M174 48c-20-12-44-2-54 16"
        fill="none"
        stroke="#fff"
        strokeOpacity="0.55"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <ellipse cx="110" cy="76" rx="18" ry="15" fill="#c41258" stroke="#6d0e34" strokeWidth="1.4" />
      <ellipse cx="104" cy="70" rx="7" ry="4" fill="#ffe6f2" opacity="0.9" />
    </svg>
  );
}

export function GiftIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect x="10" y="28" width="44" height="28" rx="4" fill="#e2186a" />
      <rect x="8" y="20" width="48" height="12" rx="3" fill="#ff4b8a" />
      <path d="M32 20v36" stroke="#fff6ee" strokeWidth="4" />
      <path d="M32 22c-6-12-20-12-20-3 6 1 14 3 20 3Z" fill="#ffd0e4" />
      <path d="M32 22c6-12 20-12 20-3-6 1-14 3-20 3Z" fill="#ffd0e4" />
      <circle cx="32" cy="21" r="3" fill="#fff6ee" />
    </svg>
  );
}

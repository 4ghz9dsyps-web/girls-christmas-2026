export function SantaMartini() {
  return (
    <svg
      className="santa"
      viewBox="0 0 400 360"
      role="img"
      aria-label="Santa reclining in a martini glass, jeweled sunglasses on, blowing a pink bubble and holding a cocktail"
    >
      <defs>
        <linearGradient id="santa-liquid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ff8ab6" />
          <stop offset="48%" stopColor="#e21868" />
          <stop offset="100%" stopColor="#a10f45" />
        </linearGradient>
        <linearGradient id="santa-suit" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff78aa" />
          <stop offset="100%" stopColor="#d3125c" />
        </linearGradient>
        <linearGradient id="santa-boot" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ef3b58" />
          <stop offset="100%" stopColor="#8c1028" />
        </linearGradient>
        <linearGradient id="santa-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe7a6" />
          <stop offset="100%" stopColor="#d79a2c" />
        </linearGradient>
        <radialGradient id="santa-gum" cx="35%" cy="32%" r="70%">
          <stop offset="0%" stopColor="#ffe4f2" />
          <stop offset="42%" stopColor="#ff8dc4" />
          <stop offset="100%" stopColor="#e24b90" />
        </radialGradient>
      </defs>

      <ellipse cx="200" cy="332" rx="74" ry="14" fill="#b41452" />
      <ellipse cx="200" cy="328" rx="74" ry="12" fill="#f7d5e3" stroke="#7a1234" strokeWidth="3" />
      <rect x="193" y="286" width="14" height="44" rx="6" fill="url(#santa-liquid)" stroke="#7a1234" strokeWidth="3" />

      <path
        d="M24 168 L186 292 Q200 306 214 292 L376 168 Q200 198 24 168 Z"
        fill="url(#santa-liquid)"
        stroke="#7a1234"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path
        d="M58 186 C90 230 120 250 148 262"
        fill="none"
        stroke="#fff"
        strokeOpacity="0.35"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <circle cx="118" cy="214" r="5" fill="#fff" opacity="0.28" />
      <circle cx="250" cy="200" r="7" fill="#fff" opacity="0.2" />
      <circle cx="196" cy="248" r="3.5" fill="#fff" opacity="0.35" />

      <path d="M24 168 Q200 146 376 168" fill="none" stroke="#7a1234" strokeWidth="3.5" />

      <path
        d="M168 214 C220 206 270 176 312 156"
        fill="none"
        stroke="#7a1234"
        strokeWidth="30"
        strokeLinecap="round"
      />
      <path
        d="M168 214 C220 206 270 176 312 156"
        fill="none"
        stroke="url(#santa-suit)"
        strokeWidth="24"
        strokeLinecap="round"
      />
      <path
        d="M156 228 C214 232 286 206 334 186"
        fill="none"
        stroke="#7a1234"
        strokeWidth="28"
        strokeLinecap="round"
      />
      <path
        d="M156 228 C214 232 286 206 334 186"
        fill="none"
        stroke="url(#santa-suit)"
        strokeWidth="22"
        strokeLinecap="round"
      />

      <g transform="rotate(-18 150 188)">
        <ellipse cx="150" cy="196" rx="52" ry="38" fill="url(#santa-suit)" stroke="#7a1234" strokeWidth="3" />
        <path
          d="M138 170 q10 36 4 58"
          fill="none"
          stroke="#fffaf4"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path d="M112 196 q28 18 62 6" fill="none" stroke="#3a1020" strokeWidth="7" strokeLinecap="round" />
        <rect x="148" y="188" width="16" height="13" rx="2" fill="url(#santa-gold)" stroke="#8a6418" strokeWidth="1" />
      </g>
      <ellipse cx="124" cy="168" rx="16" ry="11" fill="#fffaf4" stroke="#7a1234" strokeWidth="2.4" />

      <path d="M24 168 Q200 196 376 168" fill="none" stroke="#7a1234" strokeWidth="4" />

      <g transform="rotate(-28 318 150)">
        <path
          d="M292 138 h46 q14 0 14 12 v10 q0 10 -12 10 h-56 q-8 0 -8 -12 z"
          fill="url(#santa-boot)"
          stroke="#6e0e22"
          strokeWidth="2.2"
        />
        <rect x="290" y="128" width="30" height="14" rx="5" fill="#fffaf4" stroke="#6e0e22" strokeWidth="2" />
        <rect x="326" y="150" width="16" height="10" rx="2" fill="url(#santa-gold)" stroke="#8a6418" />
      </g>
      <g transform="rotate(8 340 188)">
        <path
          d="M312 176 h42 q12 0 12 11 v8 q0 9 -10 9 h-50 q-8 0 -8 -10 z"
          fill="url(#santa-boot)"
          stroke="#6e0e22"
          strokeWidth="2.2"
        />
        <rect x="310" y="166" width="26" height="13" rx="5" fill="#fffaf4" stroke="#6e0e22" strokeWidth="2" />
        <rect x="342" y="186" width="14" height="9" rx="2" fill="url(#santa-gold)" stroke="#8a6418" />
      </g>

      <path
        d="M132 186 C96 186 62 176 46 166"
        fill="none"
        stroke="#7a1234"
        strokeWidth="22"
        strokeLinecap="round"
      />
      <path
        d="M132 186 C96 186 62 176 46 166"
        fill="none"
        stroke="url(#santa-suit)"
        strokeWidth="16"
        strokeLinecap="round"
      />
      <ellipse cx="78" cy="174" rx="11" ry="8" fill="#fffaf4" stroke="#7a1234" strokeWidth="2" />
      <ellipse cx="42" cy="164" rx="13" ry="9" fill="#f6c7b0" stroke="#7a1234" strokeWidth="2.2" />

      <path
        d="M176 156 C204 128 228 112 250 102"
        fill="none"
        stroke="#7a1234"
        strokeWidth="20"
        strokeLinecap="round"
      />
      <path
        d="M176 156 C204 128 228 112 250 102"
        fill="none"
        stroke="url(#santa-suit)"
        strokeWidth="14"
        strokeLinecap="round"
      />
      <ellipse cx="214" cy="124" rx="10" ry="8" fill="#fffaf4" stroke="#7a1234" strokeWidth="2" />
      <ellipse cx="258" cy="98" rx="12" ry="9" fill="#f6c7b0" stroke="#7a1234" strokeWidth="2.2" />

      <g transform="translate(262 42) rotate(12)">
        <path d="M2 30h36L20 54Z" fill="#ffd5e6" stroke="#7a1234" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M8 30h26L20 46Z" fill="#c4164c" />
        <path d="M20 54v12" stroke="#7a1234" strokeWidth="2.2" />
        <path d="M22 28c8-16 10-22 6-26" fill="none" stroke="#2f8f46" strokeWidth="2.2" />
        <ellipse cx="30" cy="10" rx="5" ry="2.2" fill="#3aaa58" transform="rotate(-40 30 10)" />
        <ellipse cx="24" cy="16" rx="4" ry="1.8" fill="#47b864" transform="rotate(-20 24 16)" />
      </g>

      <g transform="rotate(-8 132 92)">
        <circle cx="78" cy="58" r="15" fill="#fffaf4" stroke="#7a1234" strokeWidth="2.4" />
        <path
          d="M96 96 C84 48 128 28 176 48 C156 66 146 92 140 108"
          fill="#ef2b72"
          stroke="#7a1234"
          strokeWidth="3"
        />
        <ellipse
          cx="128"
          cy="78"
          rx="36"
          ry="11"
          fill="#fffaf4"
          stroke="#7a1234"
          strokeWidth="2.5"
          transform="rotate(-8 128 78)"
        />
        <circle cx="132" cy="104" r="32" fill="#f6c7b0" stroke="#7a1234" strokeWidth="3" />
        <circle cx="118" cy="112" r="5" fill="#f4a0b4" opacity="0.85" />
        <circle cx="154" cy="110" r="5" fill="#f4a0b4" opacity="0.85" />
        <ellipse cx="124" cy="128" rx="14" ry="16" fill="#fffdfb" stroke="#7a1234" strokeWidth="2.2" />
        <ellipse cx="150" cy="126" rx="14" ry="15" fill="#fffdfb" stroke="#7a1234" strokeWidth="2.2" />
        <ellipse cx="136" cy="140" rx="20" ry="16" fill="#fffdfb" stroke="#7a1234" strokeWidth="2.4" />
        <path
          d="M114 122 q14 12 22 0 q10 12 24 0 q-12 10 -24 7 q-12 2 -22 -7Z"
          fill="#fffdfb"
          stroke="#7a1234"
          strokeWidth="2"
        />
        <g stroke="#1b1220" strokeWidth="2.6">
          <circle cx="118" cy="104" r="12" fill="#1a2330" />
          <circle cx="148" cy="102" r="12" fill="#1a2330" />
          <path d="M130 104 h6" fill="none" />
          <path d="M112 100 l5 2" stroke="#fff" strokeWidth="1.6" />
          <path d="M142 98 l5 2" stroke="#fff" strokeWidth="1.6" />
        </g>
        <circle cx="108" cy="96" r="2.5" fill="#3dce7a" />
        <circle cx="160" cy="94" r="2.5" fill="#ff4d8d" />
        <circle cx="118" cy="114" r="2" fill="#ffd24a" />
        <circle cx="150" cy="112" r="2" fill="#7af0c0" />
      </g>

      <g>
        <circle cx="176" cy="118" r="16" fill="url(#santa-gum)" stroke="#c43878" strokeWidth="2" />
        <ellipse cx="170" cy="112" rx="5" ry="3" fill="#fff" opacity="0.75" />
      </g>
    </svg>
  );
}

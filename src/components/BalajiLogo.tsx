export function BalajiCrestLogo({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 220 106" aria-hidden="true">
      <ellipse cx="110" cy="24" rx="28" ry="20" fill="#23126b" stroke="#fff" strokeWidth="3.5" />
      <path d="M90 22c6-9 34-9 40 0-6 9-34 9-40 0Z" fill="#fff" />
      <text
        x="110"
        y="25.5"
        textAnchor="middle"
        fill="#23126b"
        fontSize="8.5"
        fontWeight="900"
        fontFamily='"DM Sans", sans-serif'
      >
        BALAJI
      </text>
      <path
        d="M36 42h148c10 0 18 7 18 16v8c0 9-8 16-18 16h-26l-6 14c-20-6-64-6-84 0l-6-14H36c-10 0-18-7-18-16v-8c0-9 8-16 18-16Z"
        fill="#23126b"
        stroke="#fff"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M66 76c26-7 62-7 88 0l-8 22c-22-6-50-6-72 0Z"
        fill="#009b3a"
        stroke="#23126b"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <text
        x="110"
        y="71"
        textAnchor="middle"
        fill="#ffe600"
        fontSize="37"
        fontWeight="900"
        letterSpacing="-0.5"
        fontFamily='"Archivo", "Arial Black", sans-serif'
        fontStyle="italic"
      >
        BALAJI
      </text>
      <text
        x="110"
        y="91"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="14.5"
        fontWeight="800"
        letterSpacing="1.6"
        fontFamily='"DM Sans", sans-serif'
      >
        WAFERS
      </text>
    </svg>
  );
}

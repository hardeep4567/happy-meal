export default function PlateIllustration({ className = "" }) {
  return (
    <svg
      viewBox="0 0 220 160"
      fill="none"
      role="img"
      aria-label="An empty plate with a fork and spoon"
      className={className}
    >
      <ellipse cx="110" cy="88" rx="72" ry="52" fill="#F3EADD" />
      <ellipse cx="110" cy="88" rx="72" ry="52" stroke="#221A14" strokeWidth="2" />
      <ellipse cx="110" cy="88" rx="52" ry="36" stroke="#E4572E" strokeWidth="2.5" />
      <ellipse cx="110" cy="88" rx="36" ry="23" stroke="#E2D5C4" strokeWidth="2" />
      <path
        d="M34 44c-3 6-3.5 13-1.5 19"
        stroke="#E4572E"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M24 52c-2.4 5-2.8 10.4-1.2 15.2"
        stroke="#E4572E"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <g stroke="#221A14" strokeWidth="2.4" strokeLinecap="round">
        <path d="M178 30v34c0 6 4 9 4 14v46" />
        <path d="M188 30v34c0 6-6 9-6 14" />
        <path d="M183 30v30" />
      </g>
      <g stroke="#221A14" strokeWidth="2.4" strokeLinecap="round">
        <path d="M32 92v46" />
        <path d="M26 40c0 12 2.5 18 6 22 3.5-4 6-10 6-22" />
        <path d="M32 62v30" />
      </g>
      <circle cx="110" cy="88" r="5" fill="#E4572E" />
      <path
        d="M96 132c8 4 20 4 28 0"
        stroke="#E2D5C4"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

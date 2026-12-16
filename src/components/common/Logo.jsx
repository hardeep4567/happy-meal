export default function Logo({ size = 36, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      role="img"
      aria-label="Happy Meal logo"
      className={className}
    >
      <circle cx="20" cy="20" r="18.25" fill="#FBE7DE" stroke="#221A14" strokeWidth="1.6" />
      <path
        d="M20 3.75c-3.1 0-5.6 2.5-5.6 5.6 0 2.2 1.3 4.1 3.2 5-.9 1.3-1.4 2.9-1.4 4.6v12.3c0 3.2 2.6 5.8 5.8 5.8s5.8-2.6 5.8-5.8V18.9c0-1.7-.5-3.3-1.4-4.6 1.9-.9 3.2-2.8 3.2-5 0-3.1-2.5-5.6-5.6-5.6Z"
        fill="#E4572E"
      />
      <path
        d="M16.4 17.9c0-2 1.6-3.6 3.6-3.6s3.6 1.6 3.6 3.6"
        stroke="#221A14"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path d="M20 17.9v12.6" stroke="#221A14" strokeWidth="1.5" strokeLinecap="round" />
      <path
        d="M20 6.6c1.4 1 2.1 2.3 2.1 3.7"
        stroke="#221A14"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}



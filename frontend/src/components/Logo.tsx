export function Logo({ size = 34 }: { size?: number }) {
  return (
    <span
      className="relative block flex-none"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 34 34" fill="none" className="block h-full w-full">
        <rect width="34" height="34" rx="10" fill="var(--brand)" />
        <path
          d="M9 23c0-3 2.4-5.2 5.3-5.2.5 0 1 .07 1.4.2A4.2 4.2 0 0 1 20 15c2.5 0 4.5 1.9 4.7 4.3 1.3.3 2.3 1.5 2.3 2.9 0 1.6-1.4 2.8-3 2.8H11.4C9.9 25 9 24.1 9 23Z"
          fill="#fff"
        />
        <circle cx="23.5" cy="11.5" r="2.5" fill="var(--accent-2)" />
      </svg>
    </span>
  );
}

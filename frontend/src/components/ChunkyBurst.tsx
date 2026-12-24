interface ChunkyBurstProps {
  className?: string;
}

export function ChunkyBurst({ className }: ChunkyBurstProps) {
  return (
    <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
      <path
        d="M40 4L48.5 26.5L72 20L57.5 39.5L76 54L52 56.5L56 78L40 61L24 78L28 56.5L4 54L22.5 39.5L8 20L31.5 26.5L40 4Z"
        fill="currentColor"
        stroke="#120B2E"
        strokeWidth="4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

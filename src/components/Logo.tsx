interface LogoProps {
  className?: string;
  showWordmark?: boolean;
}

export default function Logo({ className = "", showWordmark = true }: LogoProps) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <svg width="30" height="30" viewBox="0 0 64 64" className="shrink-0">
        <rect width="64" height="64" rx="14" fill="#215868" />
        <path
          d="M32 10 L50 17 V31 C50 43 42 51 32 55 C22 51 14 43 14 31 V17 Z"
          fill="none"
          stroke="#FFD449"
          strokeWidth="3"
        />
        <path
          d="M23 30 L30 39 L41 24"
          fill="none"
          stroke="#FFD449"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {showWordmark && (
        <span className="font-bold tracking-wide text-lg text-white">
          VISHWAS
        </span>
      )}
    </div>
  );
}

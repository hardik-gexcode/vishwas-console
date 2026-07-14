import { useEffect, useState } from "react";

interface TrustGaugeProps {
  score: number; // 0..1
  label?: string;
}

export default function TrustGauge({ score, label }: TrustGaugeProps) {
  const [animated, setAnimated] = useState(0);

  useEffect(() => {
    let raf: number;
    const start = animated;
    const target = score;
    const startTime = performance.now();
    const duration = 500;

    function tick(t: number) {
      const p = Math.min(1, (t - startTime) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setAnimated(start + (target - start) * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [score]);

  const radius = 70;
  const circumference = Math.PI * radius; // semicircle
  const pct = Math.max(0, Math.min(1, animated));
  const dash = circumference * pct;

  const color = pct >= 0.8 ? "#2E8B57" : pct >= 0.6 ? "#FFD449" : "#D64545";

  return (
    <div className="flex flex-col items-center">
      <svg width="180" height="104" viewBox="0 0 180 104">
        <path
          d="M 20 94 A 70 70 0 0 1 160 94"
          fill="none"
          stroke="#1B4A57"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <path
          d="M 20 94 A 70 70 0 0 1 160 94"
          fill="none"
          stroke={color}
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circumference}`}
          style={{ transition: "stroke 300ms ease" }}
        />
        <text x="90" y="80" textAnchor="middle" fontSize="30" fontWeight="700" fill="white">
          {pct.toFixed(2)}
        </text>
      </svg>
      {label && <p className="text-xs text-white/50 -mt-1">{label}</p>}
    </div>
  );
}

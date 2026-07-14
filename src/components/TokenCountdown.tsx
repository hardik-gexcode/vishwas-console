import { useEffect, useState } from "react";

interface TokenCountdownProps {
  initialSeconds: number;
  scope: string;
  onExpire?: () => void;
}

export default function TokenCountdown({ initialSeconds, scope, onExpire }: TokenCountdownProps) {
  const [remaining, setRemaining] = useState(initialSeconds);
  const [expired, setExpired] = useState(false);

  useEffect(() => {
    setRemaining(initialSeconds);
    setExpired(false);
  }, [initialSeconds, scope]);

  useEffect(() => {
    if (expired) return;
    if (remaining <= 0) {
      setExpired(true);
      onExpire?.();
      return;
    }
    const t = setTimeout(() => setRemaining((r) => r - 1), 1000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remaining, expired]);

  const mm = Math.floor(Math.max(0, remaining) / 60).toString().padStart(2, "0");
  const ss = Math.max(0, remaining % 60).toString().padStart(2, "0");

  return (
    <div>
      <p className="text-xs text-white/50 font-mono-brand truncate">scope: {scope}</p>
      <p className="text-xs text-white/40">signed: ML-DSA (Dilithium-3, simulated)</p>
      <div className="mt-2 flex items-center gap-3">
        <span className="text-xs text-white/50">expires in</span>
        <span className={`text-xl font-bold font-mono-brand ${expired ? "text-red-400" : "text-white"}`}>
          {mm}:{ss}
        </span>
      </div>
      {expired && (
        <span className="mt-1 inline-block rounded bg-red-500/20 px-2 py-0.5 text-[10px] font-bold text-red-300">
          AUTO-REVOKED
        </span>
      )}
    </div>
  );
}

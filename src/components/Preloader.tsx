import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export default function Preloader() {
  const [done, setDone] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => setDone(true),
    });
    tl.to(barRef.current, { width: "100%", duration: 0.9, ease: "power2.inOut" })
      .to(rootRef.current, { opacity: 0, duration: 0.5, ease: "power1.out" }, "+=0.1")
      .set(rootRef.current, { display: "none" });
    return () => {
      tl.kill();
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#0F2E36]"
    >
      <svg width="46" height="46" viewBox="0 0 64 64" className="mb-4">
        <rect width="64" height="64" rx="14" fill="#215868" />
        <path d="M32 10 L50 17 V31 C50 43 42 51 32 55 C22 51 14 43 14 31 V17 Z" fill="none" stroke="#FFD449" strokeWidth="3" />
        <path d="M23 30 L30 39 L41 24" fill="none" stroke="#FFD449" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div className="h-[2px] w-40 overflow-hidden rounded-full bg-white/10">
        <div ref={barRef} className="h-full w-0 bg-gold" />
      </div>
    </div>
  );
}

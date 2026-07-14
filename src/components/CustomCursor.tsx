import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { gsap } from "gsap";

interface Sparkle {
  id: number;
  x: number;
  y: number;
  size: number;
}

let sparkleId = 0;

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [ready, setReady] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);
  const lastSparkleAt = useRef(0);

  // Pass 1: decide once whether this is a mouse-driven device at all.
  useEffect(() => {
    setEnabled(window.matchMedia("(pointer: fine)").matches);
  }, []);

  // Pass 2: wire everything up AFTER the cursor elements have actually mounted
  // (this only fires once `enabled` flips true and the DOM nodes below exist).
  useEffect(() => {
    if (!enabled) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const dotX = gsap.quickTo(dot, "x", { duration: 0.1, ease: "power3.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.1, ease: "power3.out" });
    const ringX = gsap.quickTo(ring, "x", { duration: 0.42, ease: "power3.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.42, ease: "power3.out" });

    function onMove(e: MouseEvent) {
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
      setReady(true);

      const now = performance.now();
      if (now - lastSparkleAt.current > 45) {
        lastSparkleAt.current = now;
        const id = sparkleId++;
        setSparkles((prev) => [
          ...prev.slice(-16),
          {
            id,
            x: e.clientX + (Math.random() - 0.5) * 14,
            y: e.clientY + (Math.random() - 0.5) * 14,
            size: 3 + Math.random() * 4,
          },
        ]);
        window.setTimeout(() => {
          setSparkles((prev) => prev.filter((s) => s.id !== id));
        }, 700);
      }
    }

    function onOver(e: MouseEvent) {
      const target = e.target as HTMLElement;
      setHovering(!!target.closest("a, button, [data-cursor-hover]"));
    }

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
    };
  }, [enabled]);

  if (!enabled) return null;

  return createPortal(
    <>
      <style>{`
        @media (pointer: fine) {
          html, body, a, button, [data-cursor-hover], * { cursor: none !important; }
        }
        @keyframes vishwas-sparkle {
          0%   { transform: scale(1) rotate(0deg); opacity: 1; }
          100% { transform: scale(0) rotate(70deg) translateY(-16px); opacity: 0; }
        }
      `}</style>

      {sparkles.map((s) => (
        <span
          key={s.id}
          className="pointer-events-none fixed z-[9998]"
          style={{
            left: s.x,
            top: s.y,
            width: s.size,
            height: s.size,
            marginLeft: -s.size / 2,
            marginTop: -s.size / 2,
            background: "linear-gradient(135deg, #FFD449, #FFF3C4)",
            clipPath: "polygon(50% 0%, 61% 39%, 100% 50%, 61% 61%, 50% 100%, 39% 61%, 0% 50%, 39% 39%)",
            animation: "vishwas-sparkle 700ms ease-out forwards",
            boxShadow: "0 0 6px rgba(255,212,73,0.8)",
          }}
        />
      ))}

      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] rounded-full border transition-[width,height,margin,opacity,border-color] duration-200"
        style={{
          width: hovering ? 54 : 34,
          height: hovering ? 54 : 34,
          marginLeft: hovering ? -27 : -17,
          marginTop: hovering ? -27 : -17,
          opacity: ready ? (hovering ? 0.95 : 0.55) : 0,
          borderColor: hovering ? "#FFD449" : "rgba(255,212,73,0.6)",
          boxShadow: hovering ? "0 0 18px rgba(255,212,73,0.55)" : "none",
        }}
      />
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-2 w-2 rounded-full bg-gold transition-opacity duration-150"
        style={{ marginLeft: -4, marginTop: -4, opacity: ready ? 1 : 0 }}
      />
    </>,
    document.body
  );
}

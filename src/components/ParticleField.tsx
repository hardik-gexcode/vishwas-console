import { useEffect, useRef } from "react";

interface Node {
  x: number;
  y: number;
  z: number; // depth layer, 0..1 (0 = far, 1 = near)
  vx: number;
  vy: number;
}

export default function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouse = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let nodes: Node[] = [];
    let raf = 0;

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas!.width = width * dpr;
      canvas!.height = height * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function seed() {
      const count = Math.max(36, Math.floor((width * height) / 26000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        z: Math.random(),
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
      }));
    }

    function onMouseMove(e: MouseEvent) {
      const rect = canvas!.getBoundingClientRect();
      mouse.current = {
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
      };
    }

    function step() {
      ctx!.clearRect(0, 0, width, height);
      const parallaxX = (mouse.current.x - 0.5) * 26;
      const parallaxY = (mouse.current.y - 0.5) * 26;

      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;
      }

      // connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxDist = 120;
          if (dist < maxDist) {
            const depth = (a.z + b.z) / 2;
            const alpha = (1 - dist / maxDist) * 0.25 * (0.4 + depth * 0.6);
            ctx!.strokeStyle = `rgba(255, 212, 73, ${alpha})`;
            ctx!.lineWidth = 0.6;
            ctx!.beginPath();
            ctx!.moveTo(a.x + parallaxX * a.z, a.y + parallaxY * a.z);
            ctx!.lineTo(b.x + parallaxX * b.z, b.y + parallaxY * b.z);
            ctx!.stroke();
          }
        }
      }

      // nodes
      for (const n of nodes) {
        const px = n.x + parallaxX * n.z;
        const py = n.y + parallaxY * n.z;
        const r = 0.8 + n.z * 1.8;
        ctx!.beginPath();
        ctx!.arc(px, py, r, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(255, 212, 73, ${0.35 + n.z * 0.5})`;
        ctx!.fill();
      }

      raf = requestAnimationFrame(step);
    }

    resize();
    seed();
    function onResize() {
      resize();
      seed();
    }
    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMouseMove);
    raf = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
}

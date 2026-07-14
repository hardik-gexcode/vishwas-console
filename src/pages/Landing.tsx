import { useEffect, useLayoutEffect, useRef, Suspense, lazy } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ParticleField from "../components/ParticleField";
import TiltCard from "../components/TiltCard";
import Reveal from "../components/Reveal";
import Counter from "../components/Counter";

const TrustOrb = lazy(() => import("../components/TrustOrb"));

gsap.registerPlugin(ScrollTrigger);

const FEATURES = [
  {
    title: "Behavioural Digital Twin",
    desc: "A temporal GNN models each privileged identity against its peer cohort — not a static rule, a living baseline.",
    tag: "AI / ML",
  },
  {
    title: "Zero-Knowledge Trust Proofs",
    desc: "Every trust decision is verifiable without ever exposing the raw keystrokes or queries behind it.",
    tag: "Privacy",
  },
  {
    title: "Post-Quantum JIT Tokens",
    desc: "Access is a short-lived, scoped capability — signed for a quantum-safe world, revoked the instant trust drops.",
    tag: "Cryptography",
  },
];

const INNOVATIONS = [
  { n: "01", title: "Behavioural Digital Twin", desc: "A live, per-identity + peer-cohort model of \u201cnormal,\u201d not a static rule set." },
  { n: "02", title: "Intent-Chain Graph Matching", desc: "Catches slow, multi-session escalation — not just one bad click." },
  { n: "03", title: "Zero-Knowledge Trust Proofs", desc: "Proves trustworthiness without ever exposing raw employee behaviour." },
  { n: "04", title: "Post-Quantum JIT Tokens", desc: "Quantum-safety inside the access primitive, not bolted on as an afterthought." },
  { n: "05", title: "Adaptive Honeytoken Mesh", desc: "Turns a \u201cmaybe\u201d into a \u201cdefinitely\u201d — cutting SOC alert fatigue." },
  { n: "06", title: "Federated Consortium Bridge", desc: "One bank's discovery hardens every member bank's model within hours." },
];

const STEPS = [
  ["Request", "Privileged action requested; behaviour streams to the Digital Twin"],
  ["Score & Prove", "Deviation scored, intent-chain checked, a Trust Proof generated"],
  ["Issue & Adapt", "A scoped JIT token is issued — and auto-revokes the moment trust drops"],
];

function AnimatedHeadline() {
  const ref = useRef<HTMLHeadingElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = el.querySelectorAll("[data-word]");
    gsap.fromTo(
      words,
      { yPercent: 120, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 1, stagger: 0.05, ease: "power4.out", delay: 0.35 }
    );
  }, []);

  const line1 = "Trust isn't a login.";
  const line2 = "It's a proof, refreshed every second.";

  return (
    <h1 ref={ref} className="text-5xl sm:text-6xl font-extrabold tracking-tight">
      <span className="block overflow-hidden pb-1">
        {line1.split(" ").map((w, i) => (
          <span key={i} className="inline-block overflow-hidden mr-3 pb-1 align-top">
            <span data-word className="inline-block will-change-transform">
              {w}
            </span>
          </span>
        ))}
      </span>
      <span className="block overflow-hidden pb-1 text-gold">
        {line2.split(" ").map((w, i) => (
          <span key={i} className="inline-block overflow-hidden mr-3 pb-1 align-top">
            <span data-word className="inline-block will-change-transform">
              {w}
            </span>
          </span>
        ))}
      </span>
    </h1>
  );
}

function InnovationRail() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const container = containerRef.current;
      const track = trackRef.current;
      if (!container || !track) return;

      const scrollDistance = track.scrollWidth - container.offsetWidth;
      const st = gsap.to(track, {
        x: -scrollDistance,
        ease: "none",
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: () => `+=${scrollDistance + window.innerHeight * 0.4}`,
          scrub: 0.6,
          pin: true,
          invalidateOnRefresh: true,
        },
      });
      return () => {
        st.scrollTrigger?.kill();
        st.kill();
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative overflow-hidden lg:h-screen flex flex-col justify-center">
      <div className="mx-auto max-w-6xl px-5 pt-16 lg:pt-0">
        <p className="text-sm font-semibold uppercase tracking-widest text-gold">Six innovations, one engine</p>
        <h2 className="mt-2 text-3xl font-bold">Why nobody else has built this combination</h2>
      </div>
      <div
        ref={trackRef}
        className="mt-10 flex flex-col gap-6 px-5 lg:flex-row lg:gap-8 lg:px-[max(5vw,1.25rem)] lg:will-change-transform"
      >
        {INNOVATIONS.map((it) => (
          <div
            key={it.n}
            className="w-full shrink-0 rounded-2xl border border-white/10 bg-white/[0.04] p-8 shadow-card lg:w-[380px]"
          >
            <span className="font-mono-brand text-4xl font-bold text-white/15">{it.n}</span>
            <h3 className="mt-4 text-xl font-bold text-white">{it.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/60">{it.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Landing() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-white/10">
        <ParticleField />
        <Suspense fallback={null}>
          <TrustOrb />
        </Suspense>
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 55% at 50% 46%, rgba(15,46,54,0.82) 0%, rgba(15,46,54,0.55) 45%, rgba(15,46,54,0) 75%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-5 pt-24 pb-28 text-center">
          <p className="mb-4 inline-block rounded-full border border-gold/30 bg-gold/10 px-4 py-1 text-xs font-semibold tracking-wide text-gold">
            FINSPARK HACKATHON 2026 &middot; PRIVILEGED ACCESS & INSIDER THREAT
          </p>
          <AnimatedHeadline />
          <p className="mx-auto mt-6 max-w-2xl text-white/60 text-lg">
            VISHWAS replaces standing privileged access with a continuous, cryptographically-provable trust
            engine — behavioural AI and quantum-safe cryptography fused into a single mechanism.
          </p>
          <div className="mt-9 flex justify-center gap-4">
            <Link
              to="/console"
              data-cursor-hover
              className="rounded-full bg-gold px-7 py-3 font-bold text-teal-900 shadow-glow transition-transform hover:scale-105"
            >
              Launch SOC Console
            </Link>
            <a
              href="#innovations"
              data-cursor-hover
              className="rounded-full border border-white/20 px-7 py-3 font-semibold text-white/80 transition-colors hover:bg-white/10"
            >
              What makes it different
            </a>
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-white/[0.02] py-14">
        <Reveal className="mx-auto grid max-w-5xl grid-cols-2 gap-8 px-5 text-center sm:grid-cols-4">
          <div>
            <Counter to={6} className="text-3xl font-extrabold text-gold" />
            <p className="mt-1 text-xs text-white/50">core innovations</p>
          </div>
          <div>
            <Counter to={1} prefix="<" suffix="s" decimals={0} className="text-3xl font-extrabold text-gold" />
            <p className="mt-1 text-xs text-white/50">proof + signature time</p>
          </div>
          <div>
            <Counter to={0} className="text-3xl font-extrabold text-gold" />
            <p className="mt-1 text-xs text-white/50">raw behaviour ever exposed</p>
          </div>
          <div>
            <Counter to={3} className="text-3xl font-extrabold text-gold" />
            <p className="mt-1 text-xs text-white/50">roles served: SOC, audit, employee</p>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <Reveal>
          <h2 className="text-center text-sm font-semibold uppercase tracking-widest text-gold">
            What makes it different
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-center text-white/50">
            Move your mouse over a card — the tilt is real 3D CSS, not a gif.
          </p>
        </Reveal>
        <div className="perspective mt-10 grid gap-6 sm:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.08}>
              <TiltCard className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 shadow-card" data-cursor-hover>
                <span className="inline-block rounded-full bg-teal-400/20 px-3 py-1 text-xs font-semibold text-teal-400">
                  {f.tag}
                </span>
                <h3 className="mt-4 text-lg font-bold text-white">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{f.desc}</p>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      <div id="innovations">
        <InnovationRail />
      </div>

      <section id="how-it-works" className="border-t border-white/10 bg-white/[0.02] py-20">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <h2 className="text-center text-sm font-semibold uppercase tracking-widest text-gold">
              End-to-end flow
            </h2>
          </Reveal>
          <Reveal className="mt-10 grid gap-8 sm:grid-cols-3">
            {STEPS.map(([title, desc], i) => (
              <div key={title} className="relative">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-teal-400/20 text-lg font-bold text-gold">
                  {i + 1}
                </div>
                <h3 className="mt-4 font-bold text-white">{title}</h3>
                <p className="mt-1 text-sm text-white/60">{desc}</p>
              </div>
            ))}
          </Reveal>
          <Reveal className="mt-12 text-center">
            <Link to="/console" data-cursor-hover className="text-gold font-semibold hover:underline">
              See it running in the live console &rarr;
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-white/10 py-24 text-center">
        <Reveal className="mx-auto max-w-2xl px-5">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Judge it the way a SOC analyst would.
          </h2>
          <p className="mt-4 text-white/60">
            Every number in the console is computed live — not a screenshot. Open it, click a flagged
            session, and watch the token count down in real time.
          </p>
          <Link
            to="/console"
            data-cursor-hover
            className="mt-8 inline-block rounded-full bg-gold px-8 py-3.5 font-bold text-teal-900 shadow-glow transition-transform hover:scale-105"
          >
            Launch SOC Console
          </Link>
        </Reveal>
      </section>
    </div>
  );
}

# VISHWAS

**A continuous, cryptographically-provable trust engine for privileged access.**

Trust isn't a login. It's a proof, refreshed every second.

VISHWAS replaces standing privileged access with continuous verification. A behavioural digital twin
scores every privileged session against its peer cohort, an intent-chain graph catches multi-step
escalation before it completes, and access is granted only through short-lived, cryptographically scoped
capability tokens that shrink or revoke the instant trust drops.

**Live demo:** _add your Vercel URL here after deploying_
**Repository:** [github.com/hardik-gexcode/vishwas-console](https://github.com/hardik-gexcode/vishwas-console)

---

## What's inside

- **Landing** — a 3D trust-network hero (Three.js / WebGL), GSAP-driven scroll reveals, a horizontal
  pinned innovation rail, and real CSS 3D tilt cards.
- **SOC Console** — a live dashboard: an animated trust-score gauge, an interactive intent-chain graph,
  a real countdown on the active capability token, a session table, and an auto-generated explainability
  dossier. Every value on screen is computed, not hardcoded.

## Getting started

```bash
npm install
npm run dev
```

The app runs fully client-side by default — no external services required to develop or demo it.

## Deploying

Import this repository into [Vercel](https://vercel.com/new) and deploy with the default settings.
`vercel.json` pins the build command and output directory, and the two functions in `/api` deploy
alongside the frontend as part of the same project — there's no separate backend to host.

To exercise the real serverless functions locally:

```bash
npm i -g vercel
vercel dev
```

## How the trust engine works

| Stage | What happens |
|---|---|
| **Sense** | A privileged session's actions stream in as a token sequence (e.g. `login → grant_widen → bulk_export`). |
| **Score** | A weighted model compares query volume, timing, and peer-cohort deviation against the identity's baseline. |
| **Match** | The action sequence is compared against known escalation patterns using LCS-based sequence similarity. |
| **Prove** | A trust-proof fingerprint is generated for the decision, independently verifiable without exposing the underlying behaviour. |
| **Issue** | A scoped, time-boxed capability token is issued — and revoked automatically the moment trust drops. |

## Engineering notes

The scoring model (`src/lib/scoring.ts`) and the intent-chain matcher are real, deterministic
implementations — not placeholders. The trust-proof fingerprint uses the browser's native Web Crypto
SHA-256, a genuine cryptographic hash. The architecture is designed around post-quantum primitives
(CRYSTALS-Dilithium / ML-DSA for token signatures, CRYSTALS-Kyber / ML-KEM for key exchange, via the
open-source Open Quantum Safe project) and a zk-SNARK trust-proof circuit for production; this prototype
ships the scoring and matching logic in full and represents the cryptographic layer with real hashing
rather than a full liboqs/circom toolchain, which is out of scope for a browser-based demo.

## Stack

React · TypeScript · Vite · Tailwind CSS · React Router · GSAP + ScrollTrigger · Lenis · Three.js /
React Three Fiber · Vercel Serverless Functions

## Project structure

```
├── api/                  # Vercel serverless functions
│   ├── sessions.ts       # GET  — seeded list of privileged sessions
│   └── score.ts          # POST — generate and score one new session
├── src/
│   ├── components/       # Logo, Navbar, Footer, TrustOrb, ParticleField, CustomCursor,
│   │                     # Preloader, Reveal, Counter, TiltCard, TrustGauge, IntentGraph,
│   │                     # TokenCountdown, SessionTable, DossierPanel
│   ├── lib/               # scoring.ts, mockData.ts, api.ts, smoothScroll.ts
│   ├── pages/              # Landing.tsx, Console.tsx
│   └── types.ts
├── vercel.json
└── tailwind.config.js
```

## Team

Hardik Gupta &middot; Mishika Sharma &middot; Makshita Saini &middot; Hanish Jain
JECRC Foundation, Jaipur

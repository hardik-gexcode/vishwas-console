import type { PrivilegedSession } from "../types";

interface DossierPanelProps {
  session: PrivilegedSession;
}

export default function DossierPanel({ session }: DossierPanelProps) {
  return (
    <div className="space-y-3 text-sm text-white/80">
      <div>
        <p className="text-white/40 text-xs uppercase tracking-wide mb-1">Deviation</p>
        <p>
          Query volume <span className="font-semibold text-gold">+{session.deviationPct}%</span> vs. cohort
          baseline (peer: {session.cohort})
        </p>
      </div>
      <div>
        <p className="text-white/40 text-xs uppercase tracking-wide mb-1">Intent-chain match</p>
        <p>
          <span className="font-semibold text-gold">{session.intentMatchPct}%</span> similarity to a known
          privilege-escalation template
        </p>
      </div>
      <div>
        <p className="text-white/40 text-xs uppercase tracking-wide mb-1">Trust proof reference</p>
        <p className="font-mono-brand text-xs text-white/60 break-all">
          0x{session.proofRef ?? "\u2014"}
        </p>
        <p className="text-xs text-white/40 mt-0.5">
          Real SHA-256 fingerprint (Web Crypto) — stands in for the zk-SNARK circuit in the production design.
        </p>
      </div>
      <div>
        <p className="text-white/40 text-xs uppercase tracking-wide mb-1">Action taken</p>
        <p>
          Capability token scoped to <span className="font-mono-brand text-white/70">{session.tokenScope}</span>
        </p>
      </div>
      <div>
        <p className="text-white/40 text-xs uppercase tracking-wide mb-1">Action sequence</p>
        <p className="font-mono-brand text-xs text-white/60">{session.actions.join(" \u2192 ")}</p>
      </div>
    </div>
  );
}

import { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import type { PrivilegedSession } from "../types";
import { fetchSessions, requestNewSession } from "../lib/api";
import TrustGauge from "../components/TrustGauge";
import IntentGraph from "../components/IntentGraph";
import TokenCountdown from "../components/TokenCountdown";
import DossierPanel from "../components/DossierPanel";
import SessionTable from "../components/SessionTable";

export default function Console() {
  const [sessions, setSessions] = useState<PrivilegedSession[]>([]);
  const [selectedId, setSelectedId] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [simulating, setSimulating] = useState(false);
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    (async () => {
      const data = await fetchSessions();
      setSessions(data);
      setSelectedId(data[0]?.id ?? "");
      setLoading(false);
    })();
  }, []);

  useEffect(() => {
    if (loading || !gridRef.current) return;
    const cards = gridRef.current.querySelectorAll("[data-panel]");
    gsap.fromTo(
      cards,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: "power3.out" }
    );
  }, [loading]);

  const selected = useMemo(
    () => sessions.find((s) => s.id === selectedId) ?? sessions[0],
    [sessions, selectedId]
  );

  async function handleSimulate() {
    setSimulating(true);
    const next = await requestNewSession(sessions.length + 1);
    setSessions((prev) => [next, ...prev].slice(0, 10));
    setSelectedId(next.id);
    setSimulating(false);
  }

  function handleExpire(id: string) {
    setSessions((prev) =>
      prev.map((s) => (s.id === id && s.status !== "normal" ? { ...s, status: "revoked" } : s))
    );
  }

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center text-white/50">
        Booting the trust engine&hellip;
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-10" ref={gridRef}>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">SOC Analyst Console</h1>
          <p className="text-sm text-white/50">Live privileged-session monitoring &middot; simulated data, real scoring logic</p>
        </div>
        <button
          onClick={handleSimulate}
          disabled={simulating}
          data-cursor-hover
          className="rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-teal-900 transition-transform hover:scale-105 disabled:opacity-50"
        >
          {simulating ? "Scoring\u2026" : "+ Simulate New Session"}
        </button>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <div data-panel className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <h2 className="mb-3 text-sm font-semibold text-white/70">Live Trust Score</h2>
          {selected && <TrustGauge score={selected.trustScore} label={`session: ${selected.id}`} />}
        </div>

        <div data-panel className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <h2 className="mb-3 text-sm font-semibold text-white/70">
            Intent-Chain Graph &mdash; {selected?.id}
          </h2>
          {selected && (
            <IntentGraph nodes={selected.nodes} edges={selected.edges} matchPct={selected.intentMatchPct} />
          )}
        </div>

        <div data-panel className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <h2 className="mb-3 text-sm font-semibold text-white/70">Active JIT Capability Token</h2>
          {selected && (
            <TokenCountdown
              key={selected.id}
              initialSeconds={selected.tokenExpirySeconds}
              scope={selected.tokenScope}
              onExpire={() => handleExpire(selected.id)}
            />
          )}
        </div>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        <div data-panel className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 lg:col-span-2">
          <h2 className="mb-3 text-sm font-semibold text-white/70">Privileged Sessions &mdash; Live</h2>
          <SessionTable sessions={sessions} selectedId={selectedId} onSelect={setSelectedId} />
        </div>

        <div data-panel className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <h2 className="mb-3 text-sm font-semibold text-white/70">
            Explainability Dossier &mdash; {selected?.id}
          </h2>
          {selected && <DossierPanel session={selected} />}
        </div>
      </div>
    </div>
  );
}

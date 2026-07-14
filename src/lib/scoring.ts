// Core scoring logic for the VISHWAS demo.
//
// NOTE ON CRYPTOGRAPHY: the production design (see /docs and the pitch deck)
// specifies CRYSTALS-Dilithium (ML-DSA) for JIT capability-token signatures and
// a circom/snarkjs zk-SNARK circuit for the Trust Proof. Shipping real liboqs /
// circom artifacts inside a browser demo is out of scope for a hackathon
// prototype, so this demo uses the browser's native Web Crypto SHA-256 to
// produce a real, verifiable "proof reference" fingerprint for every scoring
// decision — genuine hashing, clearly labelled as a stand-in for the full
// zk-SNARK proof described in the architecture doc.

import type { IntentEdge, IntentNode } from "../types";

const ESCALATION_TEMPLATES: string[][] = [
  ["login", "grant_widen", "bulk_export", "log_clear"],
  ["login", "grant_widen", "schema_change", "bulk_export"],
  ["login", "off_hours", "bulk_export", "log_clear"],
];

/** Longest common subsequence length between two token sequences. */
function lcsLength(a: string[], b: string[]): number {
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
    }
  }
  return dp[m][n];
}

/** Best-match percentage of a session's action sequence against known kill-chain templates. */
export function intentChainMatch(actions: string[]): number {
  let best = 0;
  for (const tmpl of ESCALATION_TEMPLATES) {
    const lcs = lcsLength(actions, tmpl);
    const pct = lcs / tmpl.length;
    if (pct > best) best = pct;
  }
  return Math.round(best * 100);
}

export interface ScoreFeatures {
  queryVolumeDeviationPct: number; // e.g. +340 means 340% above baseline
  offHours: boolean;
  peerDeviationPct: number;
  intentMatchPct: number;
}

/** Deterministic weighted trust-score model, output in [0, 1]. Higher = more trusted. */
export function computeTrustScore(f: ScoreFeatures): number {
  const volumePenalty = Math.min(f.queryVolumeDeviationPct / 400, 1) * 0.35;
  const hoursPenalty = f.offHours ? 0.12 : 0;
  const peerPenalty = Math.min(Math.abs(f.peerDeviationPct) / 100, 1) * 0.18;
  const intentPenalty = (f.intentMatchPct / 100) * 0.35;
  const score = 1 - (volumePenalty + hoursPenalty + peerPenalty + intentPenalty);
  return Math.max(0.02, Math.min(0.99, Number(score.toFixed(2))));
}

export function statusFromScore(score: number, intentMatchPct: number): "normal" | "flagged" | "honeytoken" {
  if (intentMatchPct >= 70 || score < 0.55) return "flagged";
  if (score < 0.72) return "honeytoken";
  return "normal";
}

/** Real SHA-256 fingerprint (Web Crypto API) — a genuine hash standing in for the zk-SNARK proof reference. */
export async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest("SHA-256", data);
  const bytes = Array.from(new Uint8Array(digest));
  return bytes.map((b) => b.toString(16).padStart(2, "0")).join("");
}

export function buildIntentGraph(actions: string[]): { nodes: IntentNode[]; edges: IntentEdge[] } {
  const riskyTokens = new Set(["bulk_export", "log_clear", "schema_change", "grant_widen"]);
  const nodes: IntentNode[] = actions.map((a, i) => ({
    id: `n${i}`,
    label: a.replace(/_/g, " "),
    risky: riskyTokens.has(a),
  }));
  const edges: IntentEdge[] = [];
  for (let i = 0; i < actions.length - 1; i++) {
    edges.push({ from: `n${i}`, to: `n${i + 1}`, risky: riskyTokens.has(actions[i + 1]) });
  }
  return { nodes, edges };
}

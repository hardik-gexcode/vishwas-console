import type { PrivilegedSession, SessionStatus } from "../types";
import { buildIntentGraph, computeTrustScore, intentChainMatch, sha256Hex, statusFromScore } from "./scoring";

const COHORTS = ["DBA-Tier1", "DBA-Tier2", "Vendor", "NetOps", "CloudOps"];
const USER_PREFIXES = ["dba", "vendor_ac", "netadmin", "cloudops", "dba_sr"];

const ACTION_POOL = [
  ["login", "read_table", "logout"],
  ["login", "grant_widen", "bulk_export", "log_clear"],
  ["login", "read_table", "read_table", "logout"],
  ["login", "off_hours", "bulk_export", "log_clear"],
  ["login", "schema_change", "logout"],
  ["login", "grant_widen", "schema_change", "bulk_export"],
];

function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const TABLES = ["txn_2026Q2", "cust_profiles", "audit_log", "card_master", "kyc_docs"];

export async function generateSession(idNum: number, rnd: () => number = Math.random): Promise<PrivilegedSession> {
  const cohort = COHORTS[Math.floor(rnd() * COHORTS.length)];
  const prefix = USER_PREFIXES[Math.floor(rnd() * USER_PREFIXES.length)];
  const user = `${prefix}_${Math.floor(rnd() * 20).toString().padStart(2, "0")}`;
  const actions = ACTION_POOL[Math.floor(rnd() * ACTION_POOL.length)];

  const queryVolumeDeviationPct = Math.round(rnd() * 400);
  const offHours = rnd() > 0.75;
  const peerDeviationPct = Math.round((rnd() - 0.3) * 60);
  const intentMatchPct = intentChainMatch(actions);

  const trustScore = computeTrustScore({ queryVolumeDeviationPct, offHours, peerDeviationPct, intentMatchPct });
  const status: SessionStatus = statusFromScore(trustScore, intentMatchPct);
  const { nodes, edges } = buildIntentGraph(actions);

  const table = TABLES[Math.floor(rnd() * TABLES.length)];
  const tokenScope = status === "normal" ? `read_write:${table}` : `read_only:${table}`;
  const tokenExpirySeconds = status === "normal" ? 240 + Math.floor(rnd() * 200) : 30 + Math.floor(rnd() * 60);

  const id = `#${4400 + idNum}`;
  const proofRef = await sha256Hex(`${id}|${user}|${trustScore}|${actions.join(",")}|${Date.now()}`);

  return {
    id,
    user,
    cohort,
    trustScore,
    status,
    deviationPct: queryVolumeDeviationPct,
    intentMatchPct,
    actions,
    nodes,
    edges,
    tokenScope,
    tokenExpirySeconds,
    proofRef: proofRef.slice(0, 16),
  };
}

export async function generateSeedSessions(count = 6): Promise<PrivilegedSession[]> {
  const rnd = seededRandom(42);
  const sessions: PrivilegedSession[] = [];
  for (let i = 0; i < count; i++) {
    sessions.push(await generateSession(i, rnd));
  }
  // Guarantee at least one of each status for a representative first paint
  sessions[0].status = "flagged";
  sessions[0].trustScore = 0.63;
  sessions[0].intentMatchPct = 87;
  sessions[1].status = "normal";
  sessions[1].trustScore = 0.94;
  sessions[2].status = "honeytoken";
  sessions[2].trustScore = 0.68;
  return sessions;
}

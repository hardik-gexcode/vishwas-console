export type SessionStatus = "normal" | "flagged" | "honeytoken" | "revoked";

export interface IntentNode {
  id: string;
  label: string;
  risky: boolean;
}

export interface IntentEdge {
  from: string;
  to: string;
  risky: boolean;
}

export interface PrivilegedSession {
  id: string;
  user: string;
  cohort: string;
  trustScore: number; // 0..1
  status: SessionStatus;
  deviationPct: number;
  intentMatchPct: number;
  actions: string[];
  nodes: IntentNode[];
  edges: IntentEdge[];
  tokenScope: string;
  tokenExpirySeconds: number;
  proofRef?: string;
}

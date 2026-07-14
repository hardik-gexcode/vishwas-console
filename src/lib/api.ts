import type { PrivilegedSession } from "../types";
import { generateSeedSessions, generateSession } from "./mockData";

export async function fetchSessions(): Promise<PrivilegedSession[]> {
  try {
    const res = await fetch("/api/sessions");
    if (!res.ok) throw new Error(`status ${res.status}`);
    const data = await res.json();
    if (Array.isArray(data) && data.length > 0) return data as PrivilegedSession[];
    throw new Error("empty payload");
  } catch {
    // Local dev without `vercel dev`, or the function is unreachable — fall back
    // to the same generator client-side so the console still works end to end.
    return generateSeedSessions(6);
  }
}

export async function requestNewSession(idNum: number): Promise<PrivilegedSession> {
  try {
    const res = await fetch("/api/score", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idNum }),
    });
    if (!res.ok) throw new Error(`status ${res.status}`);
    return (await res.json()) as PrivilegedSession;
  } catch {
    return generateSession(idNum);
  }
}

import type { VercelRequest, VercelResponse } from "@vercel/node";
import { generateSeedSessions } from "../src/lib/mockData";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    res.status(405).json({ error: "Method not allowed" });
    return;
  }
  try {
    const sessions = await generateSeedSessions(6);
    res.setHeader("Cache-Control", "no-store");
    res.status(200).json(sessions);
  } catch (err) {
    res.status(500).json({ error: "Failed to generate sessions", detail: String(err) });
  }
}

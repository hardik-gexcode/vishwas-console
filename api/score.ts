import type { VercelRequest, VercelResponse } from "@vercel/node";
import { generateSession } from "../src/lib/mockData";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    res.status(405).json({ error: "Method not allowed" });
    return;
  }
  try {
    const idNum = Math.floor(Math.random() * 9000) + 100;
    const session = await generateSession(idNum);
    res.setHeader("Cache-Control", "no-store");
    res.status(200).json(session);
  } catch (err) {
    res.status(500).json({ error: "Failed to score session", detail: String(err) });
  }
}

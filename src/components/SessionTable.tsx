import type { PrivilegedSession } from "../types";

interface SessionTableProps {
  sessions: PrivilegedSession[];
  selectedId: string;
  onSelect: (id: string) => void;
}

const STATUS_STYLES: Record<string, string> = {
  normal: "bg-emerald-500/15 text-emerald-400",
  flagged: "bg-red-500/15 text-red-400",
  honeytoken: "bg-gold/15 text-gold",
  revoked: "bg-white/10 text-white/50",
};

const STATUS_LABEL: Record<string, string> = {
  normal: "normal",
  flagged: "flagged",
  honeytoken: "honeytoken set",
  revoked: "revoked",
};

export default function SessionTable({ sessions, selectedId, onSelect }: SessionTableProps) {
  return (
    <div className="overflow-x-auto scrollbar-thin">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-white/40 text-xs uppercase tracking-wide">
            <th className="pb-2 font-medium">Session</th>
            <th className="pb-2 font-medium">User / Cohort</th>
            <th className="pb-2 font-medium">Trust</th>
            <th className="pb-2 font-medium">Status</th>
          </tr>
        </thead>
        <tbody>
          {sessions.map((s) => (
            <tr
              key={s.id}
              onClick={() => onSelect(s.id)}
              data-cursor-hover
              className={`cursor-pointer border-t border-white/5 transition-colors hover:bg-white/5 ${
                selectedId === s.id ? "bg-white/10" : ""
              }`}
            >
              <td className="py-2.5 font-mono-brand text-white/80">{s.id}</td>
              <td className="py-2.5 text-white/70">
                {s.user} <span className="text-white/40">· {s.cohort}</span>
              </td>
              <td className="py-2.5 text-white/80">{s.trustScore.toFixed(2)}</td>
              <td className="py-2.5">
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${STATUS_STYLES[s.status]}`}>
                  {STATUS_LABEL[s.status]}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

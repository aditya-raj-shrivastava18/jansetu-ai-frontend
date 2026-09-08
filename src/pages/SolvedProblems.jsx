import { Trophy } from "lucide-react";
import { C } from "../theme/theme.jsx";
import { Badge, Card, ProgressBar, SectionHeading } from "../components/ui.jsx";
import { CAT, MAX_STAGE } from "../data/constants.js";

export function SolvedProblems({ challenges, role, myName }) {
  const solved = challenges.filter((c) => {
    if (c.stageIndex !== MAX_STAGE) return false;
    if (role === "university") return c.assignedUniversity === myName;
    if (role === "industry") return c.industryPartner === myName;
    if (role === "citizen") return c.submittedBy === "Citizen Reporter" || c.mine;
    return true; // government sees the full archive
  });
  return (
    <div style={{ padding: 26, maxWidth: 1140 }}>
      <SectionHeading eyebrow="Archive" title="Solved Problems" sub="Every challenge that both the university and industry partner have confirmed as fully solved." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 14 }}>
        {solved.map((c) => (
          <Card key={c.id} style={{ padding: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <Badge tone="steel">{CAT[c.category].name}</Badge>
              <Badge tone="forest"><span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}><Trophy size={11} />Solved</span></Badge>
            </div>
            <div style={{ fontWeight: 700, marginTop: 10 }}>{c.title}</div>
            <div style={{ fontSize: 12, color: C.inkSoft, marginTop: 6 }}>{c.district} · {c.assignedUniversity} × {c.industryPartner}</div>
            <div style={{ marginTop: 10 }}><ProgressBar pct={100} color={C.forestMid} /></div>
          </Card>
        ))}
        {solved.length === 0 && <div style={{ color: C.inkFaint, fontSize: 13, gridColumn: "1 / -1" }}>Nothing here yet — solved problems will appear once both sides confirm.</div>}
      </div>
    </div>
  );
}

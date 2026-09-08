import { Handshake, Layers, Trophy } from "lucide-react";
import { C } from "../theme/theme.jsx";
import { Badge, Button, Card, ProgressBar, StatTile, SectionHeading, severityTone } from "../components/ui.jsx";
import { CAT, MAX_STAGE } from "../data/constants.js";

export function IndustryDashboard({ challenges, onOpen, myName }) {
  const marketplace = challenges.filter((c) => c.stageIndex === 5 && !c.industryPartner);
  const activeCollabs = challenges.filter((c) => c.industryPartner === myName && c.stageIndex < MAX_STAGE);
  const solved = challenges.filter((c) => c.industryPartner === myName && c.stageIndex === MAX_STAGE);

  return (
    <div style={{ padding: 26, maxWidth: 1140 }}>
      <SectionHeading eyebrow="Industry / Startup / MSME / CSR" title="Collaboration marketplace" sub="Read the university's proposed solution — idea, technology and funds needed — before collaborating." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 12, marginBottom: 24 }}>
        <StatTile icon={Handshake} label="Open opportunities" value={marketplace.length} />
        <StatTile icon={Layers} label="Active collaborations" value={activeCollabs.length} tone="gold" />
        <StatTile icon={Trophy} label="Problems solved" value={solved.length} tone="forest" />
      </div>

      <div className="f-display" style={{ fontWeight: 700, fontSize: 16, marginBottom: 10 }}>Solutions ready for collaboration</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 14, marginBottom: 28 }}>
        {marketplace.map((c) => (
          <Card key={c.id} style={{ padding: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}><Badge tone="steel">{CAT[c.category].name}</Badge><Badge tone={severityTone(c.severity)}>{c.priorityScore}</Badge></div>
            <div style={{ fontWeight: 700, marginTop: 8, cursor: "pointer" }} onClick={() => onOpen(c.id)}>{c.title}</div>
            <div style={{ fontSize: 12, color: C.inkSoft, marginTop: 4 }}>{c.assignedUniversity} · {c.district}</div>
            {c.solution && (
              <>
                <div style={{ fontSize: 12.5, color: C.ink, marginTop: 10, lineHeight: 1.5 }}>{c.solution.idea.slice(0, 110)}{c.solution.idea.length > 110 ? "…" : ""}</div>
                <div style={{ fontSize: 11.5, color: C.inkSoft, marginTop: 6 }}><strong>Tech:</strong> {c.solution.technology.slice(0, 70)}{c.solution.technology.length > 70 ? "…" : ""}</div>
                {c.solution.funds && <div style={{ marginTop: 8 }}><Badge tone="gold">{c.solution.funds}</Badge></div>}
              </>
            )}
            <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
              <Button size="sm" onClick={() => onOpen(c.id)}>View Full Solution</Button>
            </div>
          </Card>
        ))}
        {marketplace.length === 0 && <div style={{ color: C.inkFaint, fontSize: 13 }}>No solutions ready for collaboration right now — check back soon.</div>}
      </div>

      <div className="f-display" style={{ fontWeight: 700, fontSize: 16, marginBottom: 10 }}>Your active collaborations</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 14 }}>
        {activeCollabs.map((c) => (
          <Card key={c.id} style={{ padding: 16, cursor: "pointer" }} onClick={() => onOpen(c.id)}>
            <div style={{ fontWeight: 700 }}>{c.title}</div>
            <div style={{ fontSize: 12, color: C.inkSoft, marginTop: 4 }}>{c.status}</div>
            <ProgressBar pct={(c.stageIndex / MAX_STAGE) * 100} />
          </Card>
        ))}
        {activeCollabs.length === 0 && <div style={{ color: C.inkFaint, fontSize: 13 }}>No collaborations joined yet.</div>}
      </div>
    </div>
  );
}

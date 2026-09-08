import { MapPin, CheckCircle2, Clock, Plus, ClipboardList } from "lucide-react";
import { C } from "../theme/theme.jsx";
import { SectionHeading, StatTile, Card, Badge, severityTone, ProgressBar, Button } from "../components/ui.jsx";
import { CAT, MAX_STAGE } from "../data/constants.js";

export function CitizenDashboard({ challenges, onOpen, onNew, userName }) {
  const mine = challenges.filter((c) => c.submittedBy === "Citizen Reporter" || c.mine);
  const inProgress = mine.filter((c) => c.stageIndex > 0 && c.stageIndex < MAX_STAGE).length;
  const resolved = mine.filter((c) => c.stageIndex >= MAX_STAGE).length;
  return (
    <div style={{ padding: 26, maxWidth: 1100 }}>
      <SectionHeading eyebrow="Welcome back" title={userName} sub="Track every challenge you've reported and see how it's turning into a solution." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 12, marginBottom: 26 }}>
        <StatTile icon={ClipboardList} label="Challenges submitted" value={mine.length} />
        <StatTile icon={Clock} label="In progress" value={inProgress} tone="gold" />
        <StatTile icon={CheckCircle2} label="Resolved / solved" value={resolved} tone="forest" />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <div className="f-display" style={{ fontWeight: 700, fontSize: 17 }}>My submitted challenges</div>
        <Button icon={Plus} onClick={onNew}>Submit New Challenge</Button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 14 }}>
        {mine.map((c) => (
          <Card key={c.id} style={{ padding: 16, cursor: "pointer" }} onClick={() => onOpen(c.id)}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <Badge tone="steel">{CAT[c.category].name}</Badge>
              <Badge tone={severityTone(c.severity)}>{c.severity}</Badge>
            </div>
            <div style={{ fontWeight: 700, marginTop: 10 }}>{c.title}</div>
            <div style={{ fontSize: 12, color: C.inkSoft, marginTop: 5, display: "flex", alignItems: "center", gap: 4 }}><MapPin size={12} /> {c.village}, {c.district}</div>
            <div style={{ marginTop: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11.5, color: C.inkSoft, marginBottom: 4 }}>
                <span>{c.status}</span><span>{Math.round((c.stageIndex / MAX_STAGE) * 100)}%</span>
              </div>
              <ProgressBar pct={(c.stageIndex / MAX_STAGE) * 100} />
            </div>
            {c.assignedUniversity && <div style={{ fontSize: 12, marginTop: 10, color: C.forestMid, fontWeight: 600 }}>🎓 {c.assignedUniversity}</div>}
          </Card>
        ))}
      </div>
    </div>
  );
}

import { Users, Handshake, Layers, ClipboardList, Trophy } from "lucide-react";
import { C } from "../theme/theme.jsx";
import {
  Badge,
  Button,
  Card,
  ProgressBar,
  StatTile,
  SectionHeading,
  severityTone
} from "../components/ui.jsx";
import { CAT, MAX_STAGE } from "../data/constants.js";

export function UniversityDashboard({ challenges, onOpen, onRequestToSolve, myName }) {
 const safeChallenges = Array.isArray(challenges) ? challenges : [];

const openChallenges = safeChallenges.filter((c) => {
  const requests = Array.isArray(c.requests) ? c.requests : [];

  return (
    Number(c.stageIndex) === 2 &&
    !requests.some((r) => r && r.university === myName)
  );
});

const myPendingRequests = safeChallenges.filter((c) => {
  const requests = Array.isArray(c.requests) ? c.requests : [];

  return (
    Number(c.stageIndex) === 2 &&
    requests.some((r) => r && r.university === myName)
  );
});

const mine = safeChallenges.filter(
  (c) => c && c.assignedUniversity === myName
);

const newlyAssigned = mine.filter(
  (c) => Number(c.stageIndex) === 3
);

const active = mine.filter(
  (c) =>
    Number(c.stageIndex) > 3 &&
    Number(c.stageIndex) < MAX_STAGE
);

const solved = mine.filter(
  (c) => Number(c.stageIndex) === MAX_STAGE
);

const students = new Set(
  mine.flatMap((c) => {
    const team = Array.isArray(c.team) ? c.team : [];

    return team
      .filter(Boolean)
      .map((t) =>
        typeof t === "string" ? t : t.name
      )
      .filter(Boolean);
  })
).size;
  return (
    <div style={{ padding: 26, maxWidth: 1140 }}>
      <SectionHeading eyebrow="University / HEI" title={`${myName} — Innovation Cell`} sub="Browse open challenges, request to solve them, then form your team and propose a solution." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 12, marginBottom: 24 }}>
        <StatTile icon={ClipboardList} label="Assigned to us" value={mine.length} />
        <StatTile icon={Layers} label="Active projects" value={active.length} tone="gold" />
        <StatTile icon={Users} label="Students involved" value={students} />
        <StatTile icon={Handshake} label="Industry collaborations" value={mine.filter((c) => c.industryPartner).length} tone="rust" />
        <StatTile icon={Trophy} label="Solved" value={solved.length} tone="forest" />
      </div>

      <div className="f-display" style={{ fontWeight: 700, fontSize: 16, marginBottom: 10 }}>Open challenges — request to solve</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 14, marginBottom: 26 }}>
        {openChallenges.map((c) => (
          <Card key={c.id} style={{ padding: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}><Badge tone="steel">{CAT[c.category].name}</Badge><Badge tone={severityTone(c.severity)}>{c.priorityScore}</Badge></div>
            <div style={{ fontWeight: 700, marginTop: 8, cursor: "pointer" }} onClick={() => onOpen(c.id)}>{c.title}</div>
            <div style={{ fontSize: 12, color: C.inkSoft, marginTop: 4 }}>{c.district} · {c.requests.length} other request{c.requests.length === 1 ? "" : "s"}</div>
            <Button size="sm" variant="rust" style={{ marginTop: 10 }} onClick={() => onRequestToSolve(c, myName)}>Request to Solve</Button>
          </Card>
        ))}
        {openChallenges.length === 0 && <div style={{ color: C.inkFaint, fontSize: 13 }}>No open challenges right now — check back soon.</div>}
      </div>

      {myPendingRequests.length > 0 && (
        <div style={{ marginBottom: 26 }}>
          <div className="f-display" style={{ fontWeight: 700, fontSize: 16, marginBottom: 10 }}>Your pending requests</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 14 }}>
            {myPendingRequests.map((c) => (
              <Card key={c.id} style={{ padding: 16, cursor: "pointer" }} onClick={() => onOpen(c.id)}>
                <Badge tone="gold">Awaiting government decision</Badge>
                <div style={{ fontWeight: 700, marginTop: 8 }}>{c.title}</div>
                <div style={{ fontSize: 12, color: C.inkSoft, marginTop: 4 }}>{c.district}</div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {newlyAssigned.length > 0 && (
        <div style={{ marginBottom: 26 }}>
          <div className="f-display" style={{ fontWeight: 700, fontSize: 16, marginBottom: 10 }}>Newly assigned — form your team</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 14 }}>
            {newlyAssigned.map((c) => (
              <Card key={c.id} style={{ padding: 16, cursor: "pointer" }} onClick={() => onOpen(c.id)}>
                <Badge tone="steel">{CAT[c.category].name}</Badge>
                <div style={{ fontWeight: 700, marginTop: 8 }}>{c.title}</div>
                <div style={{ fontSize: 12, color: C.inkSoft, marginTop: 4 }}>{c.district} · Priority {c.priorityScore}</div>
                <Button size="sm" style={{ marginTop: 10 }}>Add Team Members</Button>
              </Card>
            ))}
          </div>
        </div>
      )}

      <div className="f-display" style={{ fontWeight: 700, fontSize: 16, marginBottom: 10 }}>Active projects</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 14 }}>
        {active.map((c) => (
          <Card key={c.id} style={{ padding: 16, cursor: "pointer" }} onClick={() => onOpen(c.id)}>
            <div style={{ display: "flex", justifyContent: "space-between" }}><Badge tone="steel">{CAT[c.category].name}</Badge><Badge tone="ink">{c.status}</Badge></div>
            <div style={{ fontWeight: 700, marginTop: 8 }}>{c.title}</div>
            <div style={{ marginTop: 10 }}><ProgressBar pct={(c.stageIndex / MAX_STAGE) * 100} /></div>
            <div style={{ fontSize: 11.5, color: C.inkSoft, marginTop: 6 }}>{c.team.length} team members {c.industryPartner ? `· with ${c.industryPartner}` : ""}</div>
          </Card>
        ))}
        {active.length === 0 && <div style={{ color: C.inkFaint, fontSize: 13 }}>No active projects right now.</div>}
      </div>
    </div>
  );
}

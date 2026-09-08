import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Clock, Target, ClipboardList, Trophy } from "lucide-react";
import { C } from "../theme/theme.jsx";
import { Card, StatTile, SectionHeading } from "../components/ui.jsx";
import { DistrictMap } from "../components/visuals.jsx";
import { CATEGORIES, MAX_STAGE } from "../data/constants.js";

export function Analytics({ challenges }) {
  const catData = CATEGORIES.map((c) => ({ name: c.name.split(" ")[0], value: challenges.filter((ch) => ch.category === c.id).length }));
  const avgRes = 62;
  return (
    <div style={{ padding: 26, maxWidth: 1140 }}>
      <SectionHeading eyebrow="Analytics" title="Impact & outcomes across Jharkhand" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 12, marginBottom: 22 }}>
        <StatTile icon={ClipboardList} label="Total challenges" value={challenges.length} />
        <StatTile icon={Clock} label="Open challenges" value={challenges.filter((c) => c.stageIndex < MAX_STAGE).length} tone="gold" />
        <StatTile icon={Trophy} label="Solved" value={challenges.filter((c) => c.stageIndex === MAX_STAGE).length} tone="forest" />
        <StatTile icon={Target} label="Avg. resolution (days)" value={avgRes} tone="rust" />
      </div>
      <Card style={{ padding: 18, marginBottom: 22 }}>
        <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 10 }}>Domain analytics</div>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={catData}><CartesianGrid stroke={C.line} vertical={false} /><XAxis dataKey="name" tick={{ fontSize: 10 }} interval={0} angle={-25} textAnchor="end" height={60} /><YAxis tick={{ fontSize: 11 }} /><Tooltip /><Bar dataKey="value" fill={C.forestMid} radius={[6, 6, 0, 0]} /></BarChart>
        </ResponsiveContainer>
      </Card>
      <Card style={{ padding: 18, marginBottom: 22 }}>
        <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 10 }}>Geographic distribution — click a district</div>
        <DistrictMap onSelect={() => {}} selected={null} />
      </Card>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <Card style={{ padding: 18 }}>
          <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 12 }}>Innovation outcomes</div>
          {[["Patents generated", 106], ["Research papers", 214], ["Startups created", 39], ["Prototypes developed", 187], ["Technologies deployed", 310]].map(([l, v]) => (
            <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderBottom: `1px solid ${C.line}`, fontSize: 13 }}><span style={{ color: C.inkSoft }}>{l}</span><strong>{v.toLocaleString("en-IN")}</strong></div>
          ))}
        </Card>
        <Card style={{ padding: 18 }}>
          <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 12 }}>Social impact</div>
          {[["Citizens impacted", "50,000+"], ["Villages covered", "250"], ["Problems solved", "120"], ["Estimated economic impact", "₹2 Crore"]].map(([l, v]) => (
            <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderBottom: `1px solid ${C.line}`, fontSize: 13 }}><span style={{ color: C.inkSoft }}>{l}</span><strong>{v}</strong></div>
          ))}
        </Card>
      </div>
    </div>
  );
}

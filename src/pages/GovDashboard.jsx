import { useState } from "react";
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend } from "recharts";
import { Clock, Search, GraduationCap, Layers, Rocket, ClipboardList, Trophy, Inbox } from "lucide-react";
import { C } from "../theme/theme.jsx";
import { SectionHeading, StatTile, Card, Badge, severityTone, Button, selectStyle } from "../components/ui.jsx";
import { DistrictMap } from "../components/visuals.jsx";
import { CATEGORIES, CAT, STAGES, MAX_STAGE } from "../data/constants.js";

export function GovDashboard({ challenges, onOpen }) {
  const [q, setQ] = useState(""); const [filterCat, setFilterCat] = useState("all"); const [filterStatus, setFilterStatus] = useState("all");
  const total = challenges.length;
  const pending = challenges.filter((c) => c.stageIndex <= 1).length;
  const openForRequests = challenges.filter((c) => c.stageIndex === 2).length;
  const active = challenges.filter((c) => c.stageIndex >= 3 && c.stageIndex < MAX_STAGE).length;
  const unis = new Set(challenges.filter((c) => c.assignedUniversity).map((c) => c.assignedUniversity)).size;
  const industryP = new Set(challenges.filter((c) => c.industryPartner).map((c) => c.industryPartner)).size;
  const solved = challenges.filter((c) => c.stageIndex === MAX_STAGE).length;

  const catData = CATEGORIES.map((c) => ({ name: c.name.split(" ")[0], value: challenges.filter((ch) => ch.category === c.id).length })).filter((d) => d.value > 0);
  const monthly = [["Mar", 820], ["Apr", 1140], ["May", 1390], ["Jun", 1720], ["Jul", 2010], ["Aug", 2380]].map(([name, value]) => ({ name, value }));
  const PIE_COLORS = [C.forestMid, C.rust, C.gold, C.steel, "#7A8C6F", "#9A6B44"];

  const filtered = challenges.filter((c) =>
    (filterCat === "all" || c.category === filterCat) &&
    (filterStatus === "all" || c.status === filterStatus) &&
    (c.title.toLowerCase().includes(q.toLowerCase()) || c.district.toLowerCase().includes(q.toLowerCase())));

  return (
    <div style={{ padding: 26, maxWidth: 1180 }}>
      <SectionHeading eyebrow="Government / Admin" title="State innovation overview" sub="Validate citizen-reported challenges and assign them to the universities that request to solve them." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 12, marginBottom: 22 }}>
        <StatTile icon={ClipboardList} label="Total challenges" value={total} />
        <StatTile icon={Clock} label="Pending validation" value={pending} tone="gold" />
        <StatTile icon={Inbox} label="Open for requests" value={openForRequests} />
        <StatTile icon={Layers} label="Active projects" value={active} />
        <StatTile icon={GraduationCap} label="Universities participating" value={unis} />
        <StatTile icon={Rocket} label="Industry partners" value={industryP} tone="rust" />
        <StatTile icon={Trophy} label="Problems solved" value={solved} tone="forest" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 16, marginBottom: 22 }}>
        <Card style={{ padding: 18 }}>
          <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 10 }}>Monthly challenge submissions</div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={monthly}><CartesianGrid stroke={C.line} vertical={false} /><XAxis dataKey="name" tick={{ fontSize: 11 }} /><YAxis tick={{ fontSize: 11 }} /><Tooltip /><Line type="monotone" dataKey="value" stroke={C.rust} strokeWidth={2.5} dot={{ r: 3 }} /></LineChart>
          </ResponsiveContainer>
        </Card>
        <Card style={{ padding: 18 }}>
          <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 10 }}>Problems by category</div>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={catData} dataKey="value" nameKey="name" innerRadius={44} outerRadius={72} paddingAngle={2}>
                {catData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
              </Pie>
              <Tooltip /><Legend wrapperStyle={{ fontSize: 10 }} />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <Card style={{ padding: 18, marginBottom: 22 }}>
        <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 10 }}>District-wise challenges</div>
        <DistrictMap onSelect={() => {}} selected={null} />
      </Card>

      <div style={{ display: "flex", gap: 10, marginBottom: 12, flexWrap: "wrap" }}>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by title or district…" style={{ flex: 1, minWidth: 200, padding: "9px 11px", borderRadius: 9, border: `1px solid ${C.line}`, fontSize: 13 }} />
        <select value={filterCat} onChange={(e) => setFilterCat(e.target.value)} style={selectStyle}>
          <option value="all">All categories</option>{CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} style={selectStyle}>
          <option value="all">All statuses</option>{STAGES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <Card style={{ overflow: "hidden" }}>
        <div className="scrollbar-thin" style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead><tr style={{ background: C.paper, textAlign: "left" }}>
              {["Challenge", "Category", "District", "Priority", "Status", "Requests", "Action"].map((h) => <th key={h} style={{ padding: "10px 14px", fontSize: 11.5, color: C.inkSoft, fontWeight: 600 }}>{h}</th>)}
            </tr></thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.id} style={{ borderTop: `1px solid ${C.line}` }}>
                  <td style={{ padding: "10px 14px", fontWeight: 600, cursor: "pointer" }} onClick={() => onOpen(c.id)}>{c.title}</td>
                  <td style={{ padding: "10px 14px" }}>{CAT[c.category].name}</td>
                  <td style={{ padding: "10px 14px" }}>{c.district}</td>
                  <td style={{ padding: "10px 14px" }}><Badge tone={severityTone(c.severity)}>{c.priorityScore}</Badge></td>
                  <td style={{ padding: "10px 14px" }}>{c.status}</td>
                  <td style={{ padding: "10px 14px" }}>{c.stageIndex === 2 ? c.requests.length : "—"}</td>
                  <td style={{ padding: "10px 14px" }}>
                    {c.stageIndex <= 1 && <Button size="sm" variant="subtle" onClick={() => onOpen(c.id)}>Review</Button>}
                    {c.stageIndex === 2 && c.requests.length > 0 && <Button size="sm" variant="rust" icon={GraduationCap} onClick={() => onOpen(c.id)}>Assign</Button>}
                    {c.stageIndex === 2 && c.requests.length === 0 && <Badge tone="ink">Awaiting requests</Badge>}
                    {c.stageIndex > 2 && <Button size="sm" variant="ghost" onClick={() => onOpen(c.id)}>View</Button>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

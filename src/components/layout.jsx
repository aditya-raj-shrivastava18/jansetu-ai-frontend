import { Sparkles, Bell, Search, LayoutDashboard, Handshake, BarChart3, Layers, Menu, Plus, ClipboardList, Trophy } from "lucide-react";
import { C } from "../theme/theme.jsx";
import { timeAgo } from "../lib/utils.js";

export const NAV = {
  citizen: [["dashboard", "My Challenges", LayoutDashboard], ["submit", "Submit Challenge", Plus], ["solved", "Solved Problems", Trophy]],
  government: [["dashboard", "Overview", LayoutDashboard], ["challenges", "All Challenges", ClipboardList], ["solved", "Solved Problems", Trophy], ["analytics", "Analytics", BarChart3]],
  university: [["dashboard", "Overview", LayoutDashboard], ["projects", "My Projects", Layers], ["solved", "Solved Problems", Trophy], ["analytics", "Analytics", BarChart3]],
  industry: [["dashboard", "Marketplace", Handshake], ["collabs", "My Collaborations", Layers], ["solved", "Solved Problems", Trophy], ["analytics", "Analytics", BarChart3]],
};

export function TopBar({ role, userName, notifications, onSwitchRole, onOpenNotif, notifOpen, onMarkRead, onHome, onMenu }) {
  return (
    <div style={{ height: 62, borderBottom: `1px solid ${C.line}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px", background: C.paperCard, position: "sticky", top: 0, zIndex: 20 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <button onClick={onMenu} style={{ background: "none", border: "none", cursor: "pointer", display: "none" }}><Menu size={20} /></button>
        <div onClick={onHome} style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
          <div style={{ width: 28, height: 28, borderRadius: 7, background: C.forestDeep, display: "flex", alignItems: "center", justifyContent: "center" }}><Sparkles size={14} color={C.gold} /></div>
          <span className="f-display" style={{ fontWeight: 700, fontSize: 15 }}>JanSetu AI</span>
        </div>
        <div style={{ position: "relative", marginLeft: 16 }} className="f-body">
          <div style={{ position: "relative" }}>
            <Search size={14} style={{ position: "absolute", left: 10, top: 9, color: C.inkFaint }} />
            <input placeholder="Search challenges, universities…" style={{ width: 260, padding: "8px 10px 8px 30px", borderRadius: 9, border: `1px solid ${C.line}`, fontSize: 13, background: C.paper, outline: "none" }} />
          </div>
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <select value={role} onChange={(e) => onSwitchRole(e.target.value)} style={{ border: `1px solid ${C.line}`, borderRadius: 8, padding: "7px 9px", fontSize: 12.5, background: C.paper, color: C.inkSoft, cursor: "pointer" }}>
          <option value="citizen">View as: Citizen</option>
          <option value="government">View as: Government</option>
          <option value="university">View as: University</option>
          <option value="industry">View as: Industry</option>
        </select>
        <div style={{ position: "relative" }}>
          <button onClick={onOpenNotif} style={{ background: "none", border: "none", cursor: "pointer", position: "relative" }}>
            <Bell size={19} color={C.inkSoft} />
            {notifications.some((n) => !n.read) && <span style={{ position: "absolute", top: -2, right: -2, width: 8, height: 8, borderRadius: "50%", background: C.rust }} />}
          </button>
          {notifOpen && (
            <div className="scrollbar-thin" style={{ position: "absolute", right: 0, top: 30, width: 320, maxHeight: 380, overflowY: "auto", background: "#fff", border: `1px solid ${C.line}`, borderRadius: 12, boxShadow: "0 12px 30px rgba(0,0,0,.12)", padding: 8, zIndex: 40 }}>
              <div style={{ fontWeight: 700, fontSize: 13, padding: "6px 8px" }}>Notifications</div>
              {notifications.length === 0 && <div style={{ padding: 12, fontSize: 12.5, color: C.inkSoft }}>Nothing yet.</div>}
              {notifications.map((n, i) => (
                <div key={i} onClick={() => onMarkRead(i)} style={{ padding: "9px 8px", borderRadius: 8, cursor: "pointer", background: n.read ? "transparent" : "#F2E5C733", fontSize: 12.5 }}>
                  <div style={{ fontWeight: 600, color: C.ink }}>{n.title}</div>
                  <div style={{ color: C.inkSoft, marginTop: 2 }}>{n.message}</div>
                  <div className="f-mono" style={{ color: C.inkFaint, fontSize: 10.5, marginTop: 3 }}>{timeAgo(n.ts)}</div>
                </div>
              ))}
            </div>
          )}
        </div>
        <div style={{ width: 32, height: 32, borderRadius: "50%", background: C.forestPale, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: C.forestDeep }}>
          {userName.split(" ").map((w) => w[0]).slice(0, 2).join("")}
        </div>
      </div>
    </div>
  );
}

export function Sidebar({ role, page, setPage, userName }) {
  const items = NAV[role];
  const roleLabel = { citizen: "Citizen", government: "Government", university: "University", industry: "Industry" }[role];
  return (
    <div style={{ width: 224, borderRight: `1px solid ${C.line}`, background: C.paperCard, padding: "18px 12px", display: "flex", flexDirection: "column", gap: 4, minHeight: "calc(100vh - 62px)" }}>
      <div style={{ padding: "0 8px 14px" }}>
        <div className="f-mono" style={{ fontSize: 10.5, textTransform: "uppercase", letterSpacing: ".07em", color: C.inkFaint }}>{roleLabel} portal</div>
        <div style={{ fontWeight: 700, fontSize: 13.5, marginTop: 2 }}>{userName}</div>
      </div>
      {items.map(([id, label, Icon]) => (
        <button key={id} onClick={() => setPage(id)} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 11px", borderRadius: 9, border: "none", cursor: "pointer", textAlign: "left",
          background: page === id ? C.forestDeep : "transparent", color: page === id ? "#fff" : C.inkSoft, fontSize: 13.5, fontWeight: 600 }}>
          <Icon size={16} /> {label}
        </button>
      ))}
      <div style={{ marginTop: "auto", padding: "0 8px" }}>
        <div style={{ borderTop: `1px solid ${C.line}`, paddingTop: 12, fontSize: 11.5, color: C.inkFaint, lineHeight: 1.5 }}>
          JanSetu AI · Societal Innovation Collaboration Portal, prototyped for Smart India Hackathon.
        </div>
      </div>
    </div>
  );
}

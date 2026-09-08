import { Users, Landmark, ChevronRight, ArrowLeft, GraduationCap, Rocket } from "lucide-react";
import { C } from "../theme/theme.jsx";
import { Card } from "../components/ui.jsx";

export function RoleSelect({ onPick, onBack }) {
  const roles = [
    { id: "citizen", name: "Citizen", desc: "Report a problem and track its journey to a solution.", icon: Users, user: "Sunita Devi" },
    { id: "government", name: "Government / Admin", desc: "Validate challenges and assign them to requesting universities.", icon: Landmark, user: "Dept. of Higher & Technical Education" },
    { id: "university", name: "University / HEI", desc: "Request challenges, form teams, and propose solutions.", icon: GraduationCap, user: "BIT Mesra — Innovation Cell" },
    { id: "industry", name: "Industry / Startup", desc: "Collaborate on ready solutions and help deploy them.", icon: Rocket, user: "AgroSpark Innovations" },
  ];
  return (
    <div className="f-body jansetu-bg" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div style={{ maxWidth: 760, width: "100%" }}>
        <button onClick={onBack} style={{ background: "none", border: "none", color: C.inkSoft, display: "flex", alignItems: "center", gap: 6, cursor: "pointer", marginBottom: 22, fontSize: 13 }}>
          <ArrowLeft size={15} /> Back to home
        </button>
        <div className="f-display" style={{ fontSize: 28, fontWeight: 700, marginBottom: 6 }}>Continue as…</div>
        <p style={{ color: C.inkSoft, marginBottom: 26, fontSize: 14 }}>Pick a role to enter its dashboard. You can switch roles anytime from the top bar during this demo.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 14 }}>
          {roles.map((r) => (
            <Card key={r.id} style={{ padding: 20, cursor: "pointer" }} onClick={() => onPick(r.id, r.user)}>
              <div style={{ width: 42, height: 42, borderRadius: 11, background: C.forestPale, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 12 }}>
                <r.icon size={20} color={C.forestDeep} />
              </div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>{r.name}</div>
              <div style={{ fontSize: 13, color: C.inkSoft, marginTop: 5, lineHeight: 1.5 }}>{r.desc}</div>
              <div style={{ marginTop: 12, fontSize: 12.5, color: C.forestMid, display: "flex", alignItems: "center", gap: 5, fontWeight: 600 }}>Enter dashboard <ChevronRight size={14} /></div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

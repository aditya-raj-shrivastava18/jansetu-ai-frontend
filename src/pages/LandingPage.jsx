import { useState, useEffect } from "react";
import { CheckCircle2, Users, Sparkles, TrendingUp, ArrowRight, LayoutDashboard, GraduationCap, Wrench } from "lucide-react";
import { C } from "../theme/theme.jsx";
import { Badge, Button, Card, SectionHeading, severityTone, Tilt3D } from "../components/ui.jsx";
import { OrbitScene } from "../components/visuals.jsx";
import { CATEGORIES, CAT } from "../data/constants.js";
import { seedChallenges } from "../data/mockChallenges.js";

export const Counter = ({ to, suffix = "" }) => {
  const [n, setN] = useState(0);
  useEffect(() => {
    let raf, start;
    const dur = 1400;
    const step = (t) => {
      if (!start) start = t;
      const p = Math.min(1, (t - start) / dur);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to]);
  return <span>{n.toLocaleString("en-IN")}{suffix}</span>;
};

export function LandingPage({ onEnter, onReport }) {
  return (
    <div className="f-body jansetu-bg" style={{ minHeight: "100vh", color: C.ink }}>
      <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 5vw", position: "sticky", top: 0, zIndex: 30, background: `${C.paper}ee`, backdropFilter: "blur(6px)", borderBottom: `1px solid ${C.line}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 34, height: 34, borderRadius: 9, background: C.forestDeep, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Sparkles size={17} color={C.gold} />
          </div>
          <span className="f-display" style={{ fontSize: 19, fontWeight: 700 }}>JanSetu <span style={{ color: C.rust }}>AI</span></span>
        </div>
        <div style={{ display: "flex", gap: 26, fontSize: 14, color: C.inkSoft }} className="f-body">
          {[["How it works", "how"], ["Impact", "impact"], ["Categories", "categories"]].map(([label, id]) => (
            <span key={id} onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })}
              style={{ cursor: "pointer" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = C.forestDeep)}
              onMouseLeave={(e) => (e.currentTarget.style.color = C.inkSoft)}>
              {label}
            </span>
          ))}
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <Button variant="outline" size="sm" onClick={onEnter}>Sign in</Button>
          <Button variant="rust" size="sm" icon={ArrowRight} onClick={onReport}>Report a Problem</Button>
        </div>
      </nav>

      <header className="hero-grid" style={{ padding: "70px 5vw 20px", maxWidth: 1180, margin: "0 auto" }}>
        <div className="rise" style={{ maxWidth: 620 }}>
          <Badge tone="rust">Smart India Hackathon · Societal Innovation</Badge>
          <h1 className="f-display" style={{ fontSize: "clamp(34px,4.6vw,56px)", lineHeight: 1.08, fontWeight: 700, margin: "18px 0 16px" }}>
            Transforming community challenges into <span style={{ color: C.rust }}>innovative solutions</span>.
          </h1>
          <p style={{ fontSize: 17, color: C.inkSoft, lineHeight: 1.6, maxWidth: 560 }}>
            JanSetu AI connects citizens, universities, industries and government on one bridge — turning real problems from Jharkhand's villages into research, prototypes and deployed solutions.
          </p>
          <div style={{ display: "flex", gap: 12, marginTop: 26, flexWrap: "wrap" }}>
            <Button variant="rust" icon={ArrowRight} onClick={onReport}>Report a Problem</Button>
            <Button variant="outline" icon={LayoutDashboard} onClick={onEnter}>Explore the Platform</Button>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 7, marginTop: 14, fontSize: 12.5, color: C.inkSoft }}>
            <CheckCircle2 size={14} color={C.forestMid} /> No account needed — anyone can report in under 2 minutes.
          </div>
        </div>
        <OrbitScene />
      </header>

      <section style={{ padding: "50px 5vw", maxWidth: 1180, margin: "0 auto" }} id="how">
        <SectionHeading eyebrow="The Journey" title="From a village problem to a deployed solution" sub="Every challenge moves through a transparent journey before it becomes real-world impact." />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))", gap: 14 }}>
          {[
            { t: "Report", d: "Citizens submit real-world challenges with location and evidence.", icon: Users },
            { t: "Analyze", d: "AI categorizes, scores priority and flags duplicates instantly.", icon: Sparkles },
            { t: "Request", d: "Universities browse open challenges and request to solve them.", icon: GraduationCap },
            { t: "Build", d: "The assigned team forms, designs, and proposes a solution.", icon: Wrench },
            { t: "Deploy", d: "Industry partners collaborate and the solution goes live.", icon: TrendingUp },
          ].map((s, i) => (
            <Tilt3D key={s.t}>
              <Card style={{ padding: 18, height: "100%", boxSizing: "border-box" }}>
                <div className="f-mono" style={{ color: C.gold, fontSize: 12, fontWeight: 700 }}>0{i + 1}</div>
                <div style={{ width: 36, height: 36, borderRadius: 9, background: C.forestPale, display: "flex", alignItems: "center", justifyContent: "center", margin: "10px 0" }}>
                  <s.icon size={17} color={C.forestDeep} />
                </div>
                <div style={{ fontWeight: 700, marginBottom: 5 }}>{s.t}</div>
                <div style={{ fontSize: 13, color: C.inkSoft, lineHeight: 1.5 }}>{s.d}</div>
              </Card>
            </Tilt3D>
          ))}
        </div>
      </section>

      <section style={{ background: C.forestDeep, color: "#fff", padding: "54px 5vw" }} id="impact">
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <div className="f-mono" style={{ color: C.gold, fontSize: 12, letterSpacing: ".08em", textTransform: "uppercase", marginBottom: 8 }}>Live across Jharkhand</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 22, marginTop: 10 }}>
            {[["Challenges Submitted", 12540, "+"], ["Universities Connected", 48, ""], ["Industry Partners", 126, ""], ["Solutions Developed", 310, ""], ["Citizens Impacted", 50000, "+"]].map(([label, val, suf]) => (
              <div key={label}>
                <div className="f-display" style={{ fontSize: 34, fontWeight: 700 }}><Counter to={val} suffix={suf} /></div>
                <div style={{ fontSize: 13, color: "#C9D6CC", marginTop: 4 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "54px 5vw", maxWidth: 1180, margin: "0 auto" }} id="categories">
        <SectionHeading eyebrow="Domains" title="Twelve problem domains, one classification engine" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(150px,1fr))", gap: 12 }}>
          {CATEGORIES.map((c) => (
            <Tilt3D key={c.id} maxTilt={7} lift={5}>
              <div style={{ border: `1px solid ${C.line}`, borderRadius: 12, padding: 14, background: C.paperCard, display: "flex", alignItems: "center", gap: 10 }}>
                <c.icon size={17} color={C.forestMid} />
                <span style={{ fontSize: 13, fontWeight: 600 }}>{c.name}</span>
              </div>
            </Tilt3D>
          ))}
        </div>
      </section>

      <section style={{ padding: "10px 5vw 60px", maxWidth: 1180, margin: "0 auto" }}>
        <SectionHeading eyebrow="On the platform right now" title="Challenges in motion" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 14 }}>
          {seedChallenges().slice(0, 4).map((c) => (
            <Tilt3D key={c.id}>
              <Card style={{ padding: 16, height: "100%", boxSizing: "border-box" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <Badge tone="steel">{CAT[c.category].name}</Badge>
                  <Badge tone={severityTone(c.severity)}>{c.priorityScore}/100</Badge>
                </div>
                <div style={{ fontWeight: 700, marginTop: 10, fontSize: 15 }}>{c.title}</div>
                <div style={{ fontSize: 12.5, color: C.inkSoft, marginTop: 6 }}>{c.district} · {c.status}</div>
              </Card>
            </Tilt3D>
          ))}
        </div>
      </section>

      <footer style={{ borderTop: `1px solid ${C.line}`, padding: "26px 5vw", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10, color: C.inkSoft, fontSize: 12.5 }}>
        <span>© 2026 JanSetu AI · Built for Smart India Hackathon</span>
        <span>Citizens → Government → Universities → Industry</span>
      </footer>
    </div>
  );
}

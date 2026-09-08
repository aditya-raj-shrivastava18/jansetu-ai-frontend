import { useRef, useState } from "react";
import { Users, Sparkles, GraduationCap, Rocket, ShieldCheck, Check } from "lucide-react";
import { C } from "../theme/theme.jsx";
import { STAGES, DISTRICTS } from "../data/constants.js";

export const OrbitScene = () => {
  const ref = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ x: py * -14, y: px * 20 });
  };
  const reset = () => setTilt({ x: 0, y: 0 });
  const nodes = [
    { label: "Citizen", icon: Users, color: C.forestDeep },
    { label: "AI Engine", icon: Sparkles, color: C.rust },
    { label: "University", icon: GraduationCap, color: C.steel },
    { label: "Industry", icon: Rocket, color: C.gold },
    { label: "Solution", icon: ShieldCheck, color: C.forestMid },
  ];
  const radius = 155;
  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={reset}
      style={{ height: 320, position: "relative", perspective: 1200, display: "flex", alignItems: "center", justifyContent: "center", cursor: "grab" }}>
      <div style={{ position: "absolute", width: 260, height: 260, borderRadius: "50%", background: `radial-gradient(circle, ${C.gold}22, transparent 70%)`, filter: "blur(6px)" }} />
      <div style={{ position: "relative", width: 1, height: 1, transformStyle: "preserve-3d", transform: `rotateX(${18 + tilt.x}deg) rotateY(${tilt.y}deg)`, transition: "transform .25s ease-out" }}>
        {nodes.map((n, i) => {
          const angle = (360 / nodes.length) * i;
          return (
            <div key={n.label} style={{ position: "absolute", left: 0, top: 0, transformStyle: "preserve-3d", transform: `rotateY(${angle}deg) translateZ(${radius}px)` }}>
              <div className="float-slow" style={{ transform: `rotateY(${-angle - tilt.y}deg)`, marginLeft: -55, marginTop: -55, width: 110, display: "flex", flexDirection: "column", alignItems: "center", gap: 8, animationDelay: `${i * 0.35}s` }}>
                <div style={{ width: 58, height: 58, borderRadius: "50%", background: n.color, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 18px 30px -6px rgba(18,51,42,.4), 0 0 0 6px #FBFAF3` }}>
                  <n.icon size={23} color="#fff" />
                </div>
                <span className="f-mono" style={{ fontSize: 11, color: C.inkSoft, background: "#FBFAF3", padding: "2px 9px", borderRadius: 999, border: `1px solid ${C.line}`, whiteSpace: "nowrap" }}>{n.label}</span>
              </div>
            </div>
          );
        })}
        <div style={{ position: "absolute", left: 0, top: 0, transformStyle: "preserve-3d", transform: "translateZ(0px)" }}>
          <div style={{ width: 78, height: 78, borderRadius: "50%", marginLeft: -39, marginTop: -39, background: `linear-gradient(135deg, ${C.forestDeep}, ${C.forestMid})`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 24px 44px -8px rgba(18,51,42,.5)" }}>
            <Sparkles size={27} color={C.gold} />
          </div>
        </div>
      </div>
    </div>
  );
};

export const PipelineStepper = ({ stageIndex }) => (
  <div className="scrollbar-thin" style={{ overflowX: "auto", paddingBottom: 6 }}>
    <div style={{ display: "flex", minWidth: 760 }}>
      {STAGES.map((s, i) => {
        const state = i < stageIndex ? "done" : i === stageIndex ? "current" : "pending";
        return (
          <div key={s} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", position: "relative" }}>
            {i !== 0 && <div style={{ position: "absolute", top: 13, right: "50%", width: "100%", height: 2, background: i <= stageIndex ? C.gold : C.line, zIndex: 0 }} />}
            <div style={{ width: 27, height: 27, borderRadius: "50%", zIndex: 1, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, fontFamily: "'IBM Plex Mono',monospace",
              background: state === "done" ? C.forestMid : state === "current" ? C.rust : "#fff", color: state === "pending" ? C.inkFaint : "#fff", border: `2px solid ${state === "pending" ? C.line : "transparent"}` }}>
              {state === "done" ? <Check size={13} /> : i + 1}
            </div>
            <div className="f-mono" style={{ fontSize: 10, textAlign: "center", marginTop: 8, color: state === "pending" ? C.inkFaint : C.ink, maxWidth: 100, lineHeight: 1.3 }}>{s}</div>
          </div>
        );
      })}
    </div>
  </div>
);

export const DistrictMap = ({ onSelect, selected }) => {
  const max = Math.max(...DISTRICTS.map((d) => d.problems));
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(108px,1fr))", gap: 10 }}>
      {DISTRICTS.map((d) => {
        const intensity = d.problems / max;
        const isSel = selected === d.name;
        return (
          <button key={d.name} onClick={() => onSelect(d.name)} style={{ textAlign: "left", border: isSel ? `2px solid ${C.rust}` : `1px solid ${C.line}`, borderRadius: 10, padding: "10px 11px", cursor: "pointer",
            background: `linear-gradient(135deg, rgba(30,77,59,${0.12 + intensity * 0.55}), rgba(30,77,59,${0.05 + intensity * 0.3}))` }}>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: C.ink }}>{d.name}</div>
            <div className="f-mono" style={{ fontSize: 15, color: C.forestDeep, fontWeight: 700, marginTop: 4 }}>{d.problems}</div>
            <div style={{ fontSize: 10, color: C.inkSoft }}>problems reported</div>
          </button>
        );
      })}
    </div>
  );
};

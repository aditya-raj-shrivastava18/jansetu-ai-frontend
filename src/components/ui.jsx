import { useRef, useState } from "react";
import { C } from "../theme/theme.jsx";

export const Badge = ({ children, tone = "forest" }) => {
  const tones = {
    forest: { bg: "#DCE7DD", fg: "var(--forest-deep)" },
    rust: { bg: "#F1DCD3", fg: "var(--rust)" },
    gold: { bg: "#F2E5C7", fg: "#8A6415" },
    steel: { bg: "#DCE7EC", fg: "var(--steel)" },
    ink: { bg: "#E6E4D8", fg: "var(--ink-soft)" },
  };
  const s = tones[tone] || tones.forest;
  return (
    <span className="f-mono" style={{ background: s.bg, color: s.fg, fontSize: 11, letterSpacing: ".03em", padding: "3px 9px", borderRadius: 999, fontWeight: 600, whiteSpace: "nowrap" }}>
      {children}
    </span>
  );
};

export const severityTone = (sev) => sev === "Critical" ? "rust" : sev === "High" ? "gold" : sev === "Medium" ? "steel" : "ink";

export const ProgressBar = ({ pct, color = C.forestMid, h = 8 }) => (
  <div style={{ background: "#E2DFCF", height: h, borderRadius: 999, overflow: "hidden" }}>
    <div style={{ width: `${pct}%`, background: color, height: "100%", borderRadius: 999, transition: "width .5s ease" }} />
  </div>
);

export const ScoreRing = ({ value, label, size = 92, color = C.rust }) => {
  const r = 38, c = 2 * Math.PI * r;
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
      <svg width={size} height={size} viewBox="0 0 100 100">
        <circle cx="50" cy="50" r={r} stroke="#E2DFCF" strokeWidth="9" fill="none" />
        <circle cx="50" cy="50" r={r} stroke={color} strokeWidth="9" fill="none" strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c - (value / 100) * c} transform="rotate(-90 50 50)" />
        <text x="50" y="55" textAnchor="middle" className="f-mono" fontSize="22" fontWeight="700" fill={C.ink}>{value}</text>
      </svg>
      <span className="f-mono" style={{ fontSize: 11, color: C.inkSoft, letterSpacing: ".04em", textTransform: "uppercase" }}>{label}</span>
    </div>
  );
};

export const Card = ({ children, style, ...rest }) => (
  <div style={{ background: C.paperCard, border: `1px solid ${C.line}`, borderRadius: 14, ...style }} {...rest}>{children}</div>
);

export const Tilt3D = ({ children, style, maxTilt = 9, lift = 8 }) => {
  const ref = useRef(null);
  const [t, setT] = useState({ x: 0, y: 0, active: false });
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setT({ x: py * -maxTilt, y: px * maxTilt, active: true });
  };
  const reset = () => setT({ x: 0, y: 0, active: false });
  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={reset}
      style={{
        transform: `perspective(900px) rotateX(${t.x}deg) rotateY(${t.y}deg) translateY(${t.active ? -lift : 0}px)`,
        transition: t.active ? "transform .08s ease-out" : "transform .4s cubic-bezier(.22,1,.36,1)",
        boxShadow: t.active ? "0 26px 40px -14px rgba(18,51,42,.35)" : "0 2px 6px rgba(18,51,42,.06)",
        borderRadius: 14, willChange: "transform", ...style,
      }}>
      {children}
    </div>
  );
};

export const StatTile = ({ icon: Icon, label, value, tone = "forest" }) => (
  <Tilt3D maxTilt={6} lift={4}>
    <Card style={{ padding: "16px 18px", display: "flex", alignItems: "center", gap: 14, height: "100%", boxSizing: "border-box" }}>
      <div style={{ width: 40, height: 40, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", background: tone === "rust" ? "#F1DCD3" : tone === "gold" ? "#F2E5C7" : "#DCE7DD" }}>
        <Icon size={19} color={tone === "rust" ? C.rust : tone === "gold" ? "#8A6415" : C.forestMid} />
      </div>
      <div>
        <div className="f-display" style={{ fontSize: 24, fontWeight: 700, color: C.ink, lineHeight: 1 }}>{value}</div>
        <div style={{ fontSize: 12.5, color: C.inkSoft, marginTop: 3 }}>{label}</div>
      </div>
    </Card>
  </Tilt3D>
);

export const SectionHeading = ({ eyebrow, title, sub }) => (
  <div style={{ marginBottom: 18 }}>
    {eyebrow && <div className="f-mono" style={{ fontSize: 11, letterSpacing: ".08em", textTransform: "uppercase", color: C.rust, marginBottom: 6, fontWeight: 600 }}>{eyebrow}</div>}
    <h2 className="f-display" style={{ fontSize: 26, fontWeight: 700, color: C.ink, margin: 0 }}>{title}</h2>
    {sub && <p style={{ color: C.inkSoft, marginTop: 6, fontSize: 14.5, maxWidth: 620 }}>{sub}</p>}
  </div>
);

export const Button = ({ children, onClick, variant = "primary", icon: Icon, size = "md", style, disabled }) => {
  const base = { border: "none", cursor: disabled ? "not-allowed" : "pointer", borderRadius: 10, fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 8, fontSize: size === "sm" ? 12.5 : 14, padding: size === "sm" ? "8px 13px" : "11px 18px", opacity: disabled ? 0.5 : 1, transition: "transform .15s ease, opacity .15s ease", fontFamily: "'Inter',sans-serif" };
  const variants = {
    primary: { background: C.forestDeep, color: "#fff" },
    rust: { background: C.rust, color: "#fff" },
    outline: { background: "transparent", color: C.forestDeep, border: `1.5px solid ${C.forestDeep}` },
    ghost: { background: "transparent", color: C.inkSoft },
    subtle: { background: C.forestPale, color: C.forestDeep },
  };
  return (
    <button disabled={disabled} onClick={onClick} style={{ ...base, ...variants[variant], ...style }}
      onMouseEnter={(e) => !disabled && (e.currentTarget.style.transform = "translateY(-1px)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}>
      {Icon && <Icon size={15} />} {children}
    </button>
  );
};

export const selectStyle = { padding: "9px 10px", borderRadius: 9, border: `1px solid ${C.line}`, fontSize: 13.5, background: "#fff", outline: "none" };
export const Field = ({ label, children }) => (<div><div style={{ fontSize: 12.5, fontWeight: 600, marginBottom: 6, color: C.inkSoft }}>{label}</div>{children}</div>);
export const Input = ({ value, onChange, placeholder, disabled }) => (
  <input value={value} disabled={disabled} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
    style={{ width: "100%", padding: "9px 11px", borderRadius: 9, border: `1px solid ${C.line}`, fontSize: 13.5, outline: "none", background: disabled ? C.paper : "#fff", boxSizing: "border-box" }} />
);
export const TextArea = ({ value, onChange, placeholder, rows }) => (
  <textarea value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} rows={rows}
    style={{ width: "100%", padding: "9px 11px", borderRadius: 9, border: `1px solid ${C.line}`, fontSize: 13.5, outline: "none", resize: "vertical", fontFamily: "'Inter',sans-serif", boxSizing: "border-box" }} />
);
export const MiniStat = ({ label, value }) => (
  <div><div style={{ fontSize: 11.5, color: C.inkSoft, marginBottom: 4 }}>{label}</div><div style={{ fontWeight: 700, fontSize: 13.5 }}>{value}</div></div>
);

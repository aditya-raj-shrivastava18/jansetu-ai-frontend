import { useState } from "react";
import { Upload, CheckCircle2, Sparkles, ChevronRight, ChevronLeft, ArrowRight, ArrowLeft, Image as ImageIcon, Film, File as FileIcon } from "lucide-react";
import { C } from "../theme/theme.jsx";
import { Field, Input, TextArea, selectStyle, Button, Card, SectionHeading, ScoreRing, Badge, severityTone } from "../components/ui.jsx";
import { DistrictMap } from "../components/visuals.jsx";
import { computeAIAnalysis } from "../lib/aiEngine.js";
import { DISTRICTS, CAT, STAGES } from "../data/constants.js";

export const emptyDraft = { title: "", shortDesc: "", description: "", district: "Ranchi", block: "", village: "", affectedPopulation: "", files: [] };

export function ChallengeWizard({ challenges, onSubmit, onCancel }) {
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState(emptyDraft);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const steps = ["Basic Information", "Location", "Evidence", "AI Analysis"];

  const upd = (k, v) => setDraft((d) => ({ ...d, [k]: v }));

  const canNext = () => {
    if (step === 0) return draft.title.trim() && draft.shortDesc.trim() && draft.description.trim().length > 20;
    if (step === 1) return draft.district && draft.block.trim() && draft.village.trim();
    return true;
  };

  const runAnalysis = () => {
    setStep(3); setAnalyzing(true); setAnalysis(null);
    setTimeout(() => {
      const res = computeAIAnalysis(draft, challenges);
      setAnalysis(res); setAnalyzing(false);
    }, 1600);
  };

  const handleFiles = (e, type) => {
    const files = Array.from(e.target.files || []).map((f) => ({ name: f.name, type, url: type === "image" ? URL.createObjectURL(f) : null }));
    upd("files", [...draft.files, ...files]);
  };

  const confirmSubmit = () => {
    const id = "CH-" + (2000 + Math.floor(Math.random() * 900));
    onSubmit({
      id, title: draft.title, shortDesc: draft.shortDesc, description: draft.description,
      category: analysis.category, district: draft.district, block: draft.block, village: draft.village,
      affectedPopulation: analysis.population, priorityScore: analysis.priorityScore, urgency: analysis.urgency,
      severity: analysis.severity, stageIndex: 1, status: STAGES[1], submittedBy: "Citizen Reporter", mine: true,
      createdAt: new Date().toISOString(),
      requests: [], assignedUniversity: null, team: [], solution: null, industryPartner: null,
      privateMessages: [], solvedBy: { university: false, industry: false },
      keywords: analysis.matchedKeywords,
    });
  };

  return (
    <div style={{ padding: 26, maxWidth: 900 }}>
      <button onClick={onCancel} style={{ background: "none", border: "none", color: C.inkSoft, display: "flex", alignItems: "center", gap: 6, cursor: "pointer", marginBottom: 14, fontSize: 13 }}>
        <ArrowLeft size={14} /> Back to dashboard
      </button>
      <SectionHeading eyebrow="Report a challenge" title="Submit a societal challenge" sub="Four quick steps. Our AI engine will analyze it the moment you submit." />
      <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
        {steps.map((s, i) => (
          <div key={s} style={{ flex: 1, textAlign: "center" }}>
            <div style={{ height: 5, borderRadius: 999, background: i <= step ? C.rust : C.line, marginBottom: 6 }} />
            <div className="f-mono" style={{ fontSize: 10.5, color: i <= step ? C.ink : C.inkFaint }}>{s}</div>
          </div>
        ))}
      </div>

      <Card style={{ padding: 24 }}>
        {step === 0 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <Field label="Problem title"><Input value={draft.title} onChange={(v) => upd("title", v)} placeholder="e.g. Water Scarcity in Rural Gumla" /></Field>
            <Field label="Short description"><Input value={draft.shortDesc} onChange={(v) => upd("shortDesc", v)} placeholder="One-line summary" /></Field>
            <Field label="Detailed description"><TextArea value={draft.description} onChange={(v) => upd("description", v)} placeholder="Describe the problem, who is affected, and since when…" rows={5} /></Field>
            <Field label="Estimated people affected (optional)"><Input value={draft.affectedPopulation} onChange={(v) => upd("affectedPopulation", v.replace(/\D/g, ""))} placeholder="e.g. 5000" /></Field>
          </div>
        )}
        {step === 1 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <Field label="State"><Input value="Jharkhand" onChange={() => {}} disabled /></Field>
              <Field label="District">
                <select value={draft.district} onChange={(e) => upd("district", e.target.value)} style={selectStyle}>
                  {DISTRICTS.map((d) => <option key={d.name} value={d.name}>{d.name}</option>)}
                </select>
              </Field>
              <Field label="Block"><Input value={draft.block} onChange={(v) => upd("block", v)} placeholder="e.g. Bishunpur" /></Field>
              <Field label="Village / Ward"><Input value={draft.village} onChange={(v) => upd("village", v)} placeholder="e.g. Ranidih" /></Field>
            </div>
            <div>
              <div style={{ fontSize: 12.5, fontWeight: 600, marginBottom: 8, color: C.inkSoft }}>Pin approximate location (tap district)</div>
              <DistrictMap selected={draft.district} onSelect={(d) => upd("district", d)} />
            </div>
          </div>
        )}
        {step === 2 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {[["image", "Images", ImageIcon], ["video", "Videos", Film], ["document", "Documents (PDF)", FileIcon]].map(([type, label, Icon]) => (
              <div key={type}>
                <div style={{ fontSize: 12.5, fontWeight: 600, marginBottom: 8, color: C.inkSoft }}>{label}</div>
                <label style={{ border: `1.5px dashed ${C.line}`, borderRadius: 10, padding: 16, display: "flex", alignItems: "center", gap: 10, cursor: "pointer", color: C.inkSoft, fontSize: 13 }}>
                  <Upload size={16} /> Click to upload {label.toLowerCase()}
                  <input type="file" multiple hidden onChange={(e) => handleFiles(e, type)} accept={type === "image" ? "image/*" : type === "video" ? "video/*" : ".pdf,.doc,.docx"} />
                </label>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 8 }}>
                  {draft.files.filter((f) => f.type === type).map((f, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 6, background: C.forestPale, padding: "5px 9px", borderRadius: 8, fontSize: 11.5 }}>
                      {f.url ? <img src={f.url} alt="" style={{ width: 18, height: 18, objectFit: "cover", borderRadius: 4 }} /> : <Icon size={13} />}
                      {f.name}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
        {step === 3 && (
          <AIAnalysisStep analyzing={analyzing} analysis={analysis} draft={draft} onConfirm={confirmSubmit} />
        )}
      </Card>

      {step < 3 && (
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 18 }}>
          <Button variant="ghost" icon={ChevronLeft} onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>Back</Button>
          {step < 2 ? (
            <Button icon={ChevronRight} onClick={() => setStep((s) => s + 1)} disabled={!canNext()}>Next</Button>
          ) : (
            <Button variant="rust" icon={Sparkles} onClick={runAnalysis}>Run AI Analysis</Button>
          )}
        </div>
      )}
    </div>
  );
}

export function AIAnalysisStep({ analyzing, analysis, draft, onConfirm }) {
  if (analyzing) {
    return (
      <div style={{ textAlign: "center", padding: "40px 0" }}>
        <div className="float-slow" style={{ width: 54, height: 54, borderRadius: "50%", background: C.forestPale, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
          <Sparkles size={24} color={C.forestDeep} />
        </div>
        <div style={{ fontWeight: 700 }}>Analyzing your submission…</div>
        <div style={{ fontSize: 13, color: C.inkSoft, marginTop: 6 }}>Classifying category, scoring priority, checking for duplicates, matching universities.</div>
      </div>
    );
  }
  if (!analysis) return null;
  const CatIcon = CAT[analysis.category].icon;
  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
        <CheckCircle2 size={20} color={C.forestMid} />
        <div style={{ fontWeight: 700 }}>AI analysis complete</div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginBottom: 22 }}>
        <ScoreRing value={analysis.priorityScore} label="Priority Score" color={C.rust} />
        <ScoreRing value={analysis.urgency} label="Urgency" color={C.gold} />
        <ScoreRing value={analysis.impact} label="Impact" color={C.steel} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 18 }}>
        <div>
          <div style={{ fontSize: 12, color: C.inkSoft, marginBottom: 6 }}>Detected category</div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}><CatIcon size={16} color={C.forestMid} /><span style={{ fontWeight: 700 }}>{CAT[analysis.category].name}</span></div>
        </div>
        <div>
          <div style={{ fontSize: 12, color: C.inkSoft, marginBottom: 6 }}>Severity</div>
          <Badge tone={severityTone(analysis.severity)}>{analysis.severity}</Badge>
        </div>
        <div>
          <div style={{ fontSize: 12, color: C.inkSoft, marginBottom: 6 }}>Estimated affected population</div>
          <div style={{ fontWeight: 700 }}>{analysis.population.toLocaleString("en-IN")}+</div>
        </div>
        <div>
          <div style={{ fontSize: 12, color: C.inkSoft, marginBottom: 6 }}>Keywords detected</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>{analysis.matchedKeywords.map((k) => <Badge key={k} tone="ink">{k}</Badge>)}</div>
        </div>
      </div>
      <div style={{ marginBottom: 18 }}>
        <div style={{ fontSize: 12, color: C.inkSoft, marginBottom: 8 }}>Possible duplicate challenges</div>
        {analysis.duplicates.length === 0 ? <div style={{ fontSize: 13, color: C.inkFaint }}>No similar challenges found — this looks unique.</div> : (
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {analysis.duplicates.map((d) => <div key={d.id} style={{ fontSize: 13, background: C.paper, padding: "8px 10px", borderRadius: 8 }}>⚠ Similar to <strong>{d.title}</strong> ({d.district})</div>)}
          </div>
        )}
      </div>
      <div style={{ marginBottom: 6 }}>
        <div style={{ fontSize: 12, color: C.inkSoft, marginBottom: 8 }}>Suggested institutions (informational — universities still choose to request this challenge themselves)</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {analysis.universities.slice(0, 3).map((u) => (
            <div key={u.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: C.paper, padding: "9px 12px", borderRadius: 9 }}>
              <div><div style={{ fontWeight: 600, fontSize: 13.5 }}>{u.name}</div><div style={{ fontSize: 11.5, color: C.inkSoft }}>{u.location}</div></div>
              <Badge tone="forest">{u.matchScore}% match</Badge>
            </div>
          ))}
        </div>
      </div>
      <Button variant="rust" icon={ArrowRight} style={{ marginTop: 18 }} onClick={onConfirm}>Confirm & Submit for Government Review</Button>
    </div>
  );
}

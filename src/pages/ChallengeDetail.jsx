import { useState } from "react";
import { MapPin, CheckCircle2, X, ArrowLeft, FileText, Handshake, GraduationCap, Plus, Send, UserPlus, Lock, Trophy } from "lucide-react";
import { C } from "../theme/theme.jsx";
import { Badge, severityTone, ScoreRing, Card, Button, Field, Input, TextArea, MiniStat } from "../components/ui.jsx";
import { PipelineStepper } from "../components/visuals.jsx";
import { CAT, STAGES, MAX_STAGE } from "../data/constants.js";
import { timeAgo } from "../lib/utils.js";

export function ChallengeDetail({ challenge, role, myName, onBack, onUpdate, onRequestToSolve, onAssignFromRequest, onFormTeam, onSubmitSolution, onCollaborate, onSendPrivateMessage, onMarkSolved }) {
  const [tab, setTab] = useState("pipeline");
  const [msg, setMsg] = useState("");
  const CatIcon = CAT[challenge.category].icon;

  // Team form local state
  const [teamDraft, setTeamDraft] = useState(challenge.team || []);
  const [nameInput, setNameInput] = useState("");
  const [roleInput, setRoleInput] = useState("");

  // Solution form local state
  const [idea, setIdea] = useState(challenge.solution?.idea || "");
  const [technology, setTechnology] = useState(challenge.solution?.technology || "");
  const [funds, setFunds] = useState(challenge.solution?.funds || "");

  const isMyUniversity = role === "university" && challenge.assignedUniversity === myName;
  const isMyIndustry = role === "industry" && challenge.industryPartner === myName;
  const alreadyRequested = role === "university" && challenge.requests.some((r) => r.university === myName);
  const canSeeChat = challenge.industryPartner && (isMyUniversity || isMyIndustry);

  const sendMsg = () => {
    if (!msg.trim()) return;
    const sender = isMyUniversity ? "University" : isMyIndustry ? "Industry" : role;
    onSendPrivateMessage(challenge, { from: sender, text: msg, ts: new Date().toISOString() });
    setMsg("");
  };

  const addTeamMember = () => {
    if (!nameInput.trim() || !roleInput.trim()) return;
    setTeamDraft([...teamDraft, { name: nameInput.trim(), role: roleInput.trim() }]);
    setNameInput(""); setRoleInput("");
  };
  const removeTeamMember = (i) => setTeamDraft(teamDraft.filter((_, idx) => idx !== i));

  const tabs = [["pipeline", "Pipeline"], ["team", "Team"], ["solution", "Solution"]];
  if (canSeeChat) tabs.push(["chat", "Private Chat"]);

  return (
    <div style={{ padding: 26, maxWidth: 1040 }}>
      <button onClick={onBack} style={{ background: "none", border: "none", color: C.inkSoft, display: "flex", alignItems: "center", gap: 6, cursor: "pointer", marginBottom: 14, fontSize: 13 }}>
        <ArrowLeft size={14} /> Back
      </button>
      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12, alignItems: "flex-start" }}>
        <div>
          <div style={{ display: "flex", gap: 8, marginBottom: 8, flexWrap: "wrap" }}>
            <Badge tone="steel"><span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}><CatIcon size={11} />{CAT[challenge.category].name}</span></Badge>
            <Badge tone={severityTone(challenge.severity)}>{challenge.severity} priority</Badge>
            <Badge tone="ink">{challenge.id}</Badge>
            {challenge.stageIndex === MAX_STAGE && <Badge tone="forest"><span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}><Trophy size={11} />Problem Solved</span></Badge>}
          </div>
          <div className="f-display" style={{ fontSize: 24, fontWeight: 700 }}>{challenge.title}</div>
          <div style={{ fontSize: 13, color: C.inkSoft, marginTop: 6, display: "flex", alignItems: "center", gap: 5 }}><MapPin size={13} /> {challenge.village}, {challenge.block}, {challenge.district}</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <ScoreRing value={challenge.priorityScore} label="Priority" size={78} color={C.rust} />
        </div>
      </div>

      <p style={{ color: C.inkSoft, fontSize: 14, marginTop: 14, lineHeight: 1.6, maxWidth: 760 }}>{challenge.description}</p>

      {/* Stage-specific actions */}
      {role === "government" && challenge.stageIndex <= 1 && (
        <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
          <Button variant="rust" icon={CheckCircle2} onClick={() => onUpdate({ ...challenge, stageIndex: 2, status: STAGES[2] })}>Validate & Open for University Requests</Button>
          <Button variant="outline" icon={X}>Reject</Button>
        </div>
      )}

      {role === "university" && challenge.stageIndex === 2 && !alreadyRequested && (
        <Button variant="rust" icon={GraduationCap} style={{ marginTop: 14 }} onClick={() => onRequestToSolve(challenge, myName)}>Request to Solve This Challenge</Button>
      )}
      {role === "university" && challenge.stageIndex === 2 && alreadyRequested && (
        <div style={{ marginTop: 14 }}><Badge tone="gold">Request sent — awaiting government decision</Badge></div>
      )}

      {role === "government" && challenge.stageIndex === 2 && (
        <div style={{ marginTop: 16 }}>
          <div style={{ fontWeight: 700, fontSize: 13.5, marginBottom: 8 }}>Universities requesting to solve this ({challenge.requests.length})</div>
          {challenge.requests.length === 0 ? (
            <div style={{ fontSize: 13, color: C.inkFaint }}>No universities have requested this challenge yet.</div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 8, maxWidth: 460 }}>
              {challenge.requests.map((r) => (
                <div key={r.university} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: C.paper, padding: "10px 12px", borderRadius: 9 }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 13.5 }}>{r.university}</div>
                    <div className="f-mono" style={{ fontSize: 10.5, color: C.inkFaint }}>requested {timeAgo(r.ts)}</div>
                  </div>
                  <Button size="sm" variant="rust" onClick={() => onAssignFromRequest(challenge, r.university)}>Assign</Button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {isMyUniversity && challenge.stageIndex === 6 && challenge.solvedBy.university && !challenge.solvedBy.industry && (
        <div style={{ marginTop: 14 }}><Badge tone="gold">You marked this solved — waiting for the industry partner to confirm</Badge></div>
      )}
      {isMyIndustry && challenge.stageIndex === 6 && challenge.solvedBy.industry && !challenge.solvedBy.university && (
        <div style={{ marginTop: 14 }}><Badge tone="gold">You marked this solved — waiting for the university to confirm</Badge></div>
      )}
      {challenge.stageIndex === 6 && (isMyUniversity || isMyIndustry) && (
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 14, flexWrap: "wrap" }}>
          {isMyUniversity && !challenge.solvedBy.university && (
            <Button variant="rust" icon={Trophy} onClick={() => onMarkSolved(challenge, "university")}>Mark Problem Solved (University)</Button>
          )}
          {isMyIndustry && !challenge.solvedBy.industry && (
            <Button variant="rust" icon={Trophy} onClick={() => onMarkSolved(challenge, "industry")}>Mark Problem Solved (Industry)</Button>
          )}
          <div style={{ fontSize: 12, color: C.inkSoft, display: "flex", gap: 10 }}>
            <span>{challenge.solvedBy.university ? "✅" : "⏳"} University</span>
            <span>{challenge.solvedBy.industry ? "✅" : "⏳"} Industry</span>
          </div>
        </div>
      )}

      <div style={{ display: "flex", gap: 6, marginTop: 26, borderBottom: `1px solid ${C.line}`, flexWrap: "wrap" }}>
        {tabs.map(([id, label]) => (
          <button key={id} onClick={() => setTab(id)} style={{ padding: "9px 14px", border: "none", background: "none", cursor: "pointer", fontSize: 13, fontWeight: 600,
            color: tab === id ? C.forestDeep : C.inkFaint, borderBottom: tab === id ? `2px solid ${C.rust}` : "2px solid transparent", display: "flex", alignItems: "center", gap: 5 }}>
            {id === "chat" && <Lock size={12} />}{label}
          </button>
        ))}
      </div>

      <div style={{ paddingTop: 22 }}>
        {tab === "pipeline" && (
          <Card style={{ padding: 20 }}>
            {challenge.stageIndex === MAX_STAGE ? (
              <div style={{ textAlign: "center", padding: "20px 0" }}>
                <div style={{ width: 56, height: 56, borderRadius: "50%", background: "#DCE7DD", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px" }}>
                  <Trophy size={26} color={C.forestMid} />
                </div>
                <div className="f-display" style={{ fontWeight: 700, fontSize: 19 }}>🎉 Problem Solved</div>
                <div style={{ fontSize: 13, color: C.inkSoft, marginTop: 6 }}>Confirmed by both {challenge.assignedUniversity} and {challenge.industryPartner}.</div>
              </div>
            ) : (
              <PipelineStepper stageIndex={challenge.stageIndex} />
            )}
            <div style={{ marginTop: 20, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 14 }}>
              <MiniStat label="Assigned university" value={challenge.assignedUniversity || "Pending"} />
              <MiniStat label="Industry partner" value={challenge.industryPartner || "Not yet"} />
              <MiniStat label="University requests" value={challenge.requests.length} />
              <MiniStat label="Progress" value={`${Math.round((challenge.stageIndex / MAX_STAGE) * 100)}%`} />
            </div>
          </Card>
        )}

        {tab === "team" && (
          <Card style={{ padding: 18 }}>
            <div style={{ fontWeight: 700, marginBottom: 10, fontSize: 14 }}>Project team</div>
            {challenge.team.length === 0 && challenge.stageIndex !== 3 && <div style={{ fontSize: 13, color: C.inkFaint }}>No team formed yet.</div>}
            {challenge.team.length > 0 && challenge.team.map((t, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 9, padding: "7px 0" }}>
                <div style={{ width: 26, height: 26, borderRadius: "50%", background: C.forestPale, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: C.forestDeep }}>{t.name[0]}</div>
                <div><span style={{ fontSize: 13.5, fontWeight: 600 }}>{t.name}</span><span style={{ fontSize: 12, color: C.inkSoft, marginLeft: 8 }}>{t.role}</span></div>
              </div>
            ))}

            {isMyUniversity && challenge.stageIndex === 3 && (
              <div style={{ marginTop: 16, borderTop: `1px solid ${C.line}`, paddingTop: 16 }}>
                <div style={{ fontWeight: 700, fontSize: 13.5, marginBottom: 10 }}>Add team members</div>
                {teamDraft.map((t, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: C.paper, padding: "8px 10px", borderRadius: 8, marginBottom: 6 }}>
                    <div><strong style={{ fontSize: 13 }}>{t.name}</strong> <span style={{ fontSize: 12, color: C.inkSoft }}>— {t.role}</span></div>
                    <button onClick={() => removeTeamMember(i)} style={{ background: "none", border: "none", cursor: "pointer", color: C.inkFaint }}><X size={14} /></button>
                  </div>
                ))}
                <div style={{ display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap" }}>
                  <input value={nameInput} onChange={(e) => setNameInput(e.target.value)} placeholder="Member name" style={{ flex: 1, minWidth: 140, padding: "8px 10px", borderRadius: 8, border: `1px solid ${C.line}`, fontSize: 13 }} />
                  <input value={roleInput} onChange={(e) => setRoleInput(e.target.value)} placeholder="Role (e.g. Team Lead)" style={{ flex: 1, minWidth: 140, padding: "8px 10px", borderRadius: 8, border: `1px solid ${C.line}`, fontSize: 13 }} />
                  <Button size="sm" variant="subtle" icon={Plus} onClick={addTeamMember}>Add</Button>
                </div>
                <Button variant="rust" icon={UserPlus} style={{ marginTop: 14 }} disabled={teamDraft.length === 0} onClick={() => onFormTeam(challenge, teamDraft)}>Confirm Team & Continue</Button>
              </div>
            )}
          </Card>
        )}

        {tab === "solution" && (
          <Card style={{ padding: 18 }}>
            {challenge.solution ? (
              <div>
                <div style={{ marginBottom: 14 }}>
                  <div style={{ fontSize: 12, color: C.inkSoft, marginBottom: 4 }}>Idea</div>
                  <div style={{ fontSize: 13.5, lineHeight: 1.6 }}>{challenge.solution.idea}</div>
                </div>
                <div style={{ marginBottom: 14 }}>
                  <div style={{ fontSize: 12, color: C.inkSoft, marginBottom: 4 }}>Technology required</div>
                  <div style={{ fontSize: 13.5, lineHeight: 1.6 }}>{challenge.solution.technology}</div>
                </div>
                {challenge.solution.funds && (
                  <div>
                    <div style={{ fontSize: 12, color: C.inkSoft, marginBottom: 4 }}>Funds needed</div>
                    <Badge tone="gold">{challenge.solution.funds}</Badge>
                  </div>
                )}
                {role === "industry" && challenge.stageIndex === 5 && !challenge.industryPartner && (
                  <Button variant="rust" icon={Handshake} style={{ marginTop: 16 }} onClick={() => onCollaborate(challenge, myName)}>Collaborate on This Solution</Button>
                )}
              </div>
            ) : isMyUniversity && challenge.stageIndex === 4 ? (
              <div>
                <div style={{ fontWeight: 700, fontSize: 13.5, marginBottom: 10 }}>Submit your solution idea</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  <Field label="Idea — how will this problem be solved?"><TextArea value={idea} onChange={setIdea} rows={4} placeholder="Describe the proposed solution…" /></Field>
                  <Field label="Technology required"><TextArea value={technology} onChange={setTechnology} rows={2} placeholder="e.g. IoT sensors, mobile app, solar hardware…" /></Field>
                  <Field label="Funds needed (optional)"><Input value={funds} onChange={setFunds} placeholder="e.g. ₹3,00,000 (leave blank if not needed)" /></Field>
                  <Button variant="rust" icon={FileText} disabled={!idea.trim() || !technology.trim()} onClick={() => onSubmitSolution(challenge, { idea, technology, funds: funds.trim() || null })}>Submit Solution</Button>
                </div>
              </div>
            ) : (
              <div style={{ fontSize: 13, color: C.inkFaint }}>No solution submitted yet.</div>
            )}
          </Card>
        )}

        {tab === "chat" && canSeeChat && (
          <Card style={{ padding: 18 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 12, color: C.inkSoft, fontSize: 12 }}>
              <Lock size={12} /> Private to {challenge.assignedUniversity} and {challenge.industryPartner} — not visible to the citizen or public.
            </div>
            <div className="scrollbar-thin" style={{ maxHeight: 300, overflowY: "auto", display: "flex", flexDirection: "column", gap: 12, marginBottom: 14 }}>
              {challenge.privateMessages.length === 0 && <div style={{ fontSize: 13, color: C.inkFaint }}>No messages yet — start the conversation.</div>}
              {challenge.privateMessages.map((m, i) => (
                <div key={i}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: C.forestDeep }}>{m.from} <span className="f-mono" style={{ fontWeight: 400, color: C.inkFaint, marginLeft: 6 }}>{timeAgo(m.ts)}</span></div>
                  <div style={{ fontSize: 13.5, color: C.ink, marginTop: 3, background: C.paper, padding: "8px 11px", borderRadius: 9, display: "inline-block" }}>{m.text}</div>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <input value={msg} onChange={(e) => setMsg(e.target.value)} onKeyDown={(e) => e.key === "Enter" && sendMsg()} placeholder="Write a private message…" style={{ flex: 1, padding: "9px 11px", borderRadius: 9, border: `1px solid ${C.line}`, fontSize: 13.5, outline: "none" }} />
              <Button icon={Send} onClick={sendMsg}>Send</Button>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}

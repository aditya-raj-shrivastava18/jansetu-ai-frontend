import { useState, useEffect } from "react";
import { GlobalStyle } from "./theme/theme.jsx";
import { LandingPage } from "./pages/LandingPage.jsx";
import { RoleSelect } from "./pages/RoleSelect.jsx";
import { TopBar, Sidebar } from "./components/layout.jsx";
import { CitizenDashboard } from "./pages/CitizenDashboard.jsx";
import { ChallengeWizard } from "./pages/ChallengeWizard.jsx";
import { ChallengeDetail } from "./pages/ChallengeDetail.jsx";
import { GovDashboard } from "./pages/GovDashboard.jsx";
import { UniversityDashboard } from "./pages/UniversityDashboard.jsx";
import { IndustryDashboard } from "./pages/IndustryDashboard.jsx";
import { SolvedProblems } from "./pages/SolvedProblems.jsx";
import { Analytics } from "./pages/Analytics.jsx";
import { getChallenges } from "./services/api.js";
import { STAGES, MAX_STAGE, nowMinus } from "./data/constants.js";

// Guarantees every challenge has the fields the new pipeline needs,
// even if the backend sends old/incomplete data — prevents crashes.
function normalizeChallenge(c) {
  return {
    ...c,
    stageIndex: typeof c.stageIndex === "number" ? c.stageIndex : 0,
    requests: Array.isArray(c.requests) ? c.requests : [],
    team: Array.isArray(c.team) ? c.team : [],
    solution: c.solution || null,
    industryPartner: c.industryPartner || null,
    privateMessages: Array.isArray(c.privateMessages) ? c.privateMessages : [],
    solvedBy: c.solvedBy || { university: false, industry: false },
  };
}

export default function App() {
  const [view, setView] = useState("landing");
  const [role, setRole] = useState("citizen");
  const [userName, setUserName] = useState("Sunita Devi");
  const [page, setPage] = useState("dashboard");
  const [challenges, setChallenges] = useState([]);
  useEffect(() => {
    getChallenges().then((data) => setChallenges(data.map(normalizeChallenge)));
  }, []);
  const [selected, setSelected] = useState(null);
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    { title: "Welcome to JanSetu AI", message: "Explore your dashboard to get started.", ts: nowMinus(0), read: false },
  ]);

  const UNI_NAME = "BIT Mesra";
  const INDUSTRY_NAME = "AgroSpark Innovations";
  const myName = role === "university" ? UNI_NAME : role === "industry" ? INDUSTRY_NAME : userName;

  const pushNotif = (title, message) => setNotifications((n) => [{ title, message, ts: new Date().toISOString(), read: false }, ...n]);

  const enterApp = (r, name) => { setRole(r); if (name) setUserName(name); setPage("dashboard"); setSelected(null); setView("app"); };
  const startReport = () => { setRole("citizen"); setUserName("Guest Citizen"); setPage("submit"); setSelected(null); setView("app"); };
  const switchRole = (r) => {
    const names = { citizen: "Sunita Devi", government: "Dept. of Higher & Technical Education", university: UNI_NAME, industry: INDUSTRY_NAME };
    setRole(r); setUserName(names[r]); setPage("dashboard"); setSelected(null);
  };

  const updateChallenge = (updated) => setChallenges((cs) => cs.map((c) => c.id === updated.id ? updated : c));

  const requestToSolve = (challenge, uniName) => {
    updateChallenge({ ...challenge, requests: [...challenge.requests, { university: uniName, ts: new Date().toISOString() }] });
    pushNotif("Request sent", `${uniName} requested to solve "${challenge.title}".`);
  };
  const assignFromRequest = (challenge, uniName) => {
    updateChallenge({ ...challenge, stageIndex: 3, status: STAGES[3], assignedUniversity: uniName });
    pushNotif("Challenge assigned", `"${challenge.title}" was assigned to ${uniName}.`);
  };
  const formTeam = (challenge, team) => {
    updateChallenge({ ...challenge, stageIndex: 4, status: STAGES[4], team });
    pushNotif("Team formed", `Team confirmed for "${challenge.title}".`);
  };
  const submitSolution = (challenge, solution) => {
    updateChallenge({ ...challenge, stageIndex: 5, status: STAGES[5], solution });
    pushNotif("Solution submitted", `Solution proposed for "${challenge.title}" — now visible to industry partners.`);
  };
  const collaborate = (challenge, industryName) => {
    updateChallenge({ ...challenge, stageIndex: 6, status: STAGES[6], industryPartner: industryName });
    pushNotif("Collaboration started", `${industryName} joined "${challenge.title}" as an industry partner.`);
  };
  const sendPrivateMessage = (challenge, message) => {
    updateChallenge({ ...challenge, privateMessages: [...challenge.privateMessages, message] });
  };
  const markSolved = (challenge, who) => {
    const solvedBy = { ...challenge.solvedBy, [who]: true };
    const bothDone = solvedBy.university && solvedBy.industry;
    updateChallenge({ ...challenge, solvedBy, stageIndex: bothDone ? MAX_STAGE : challenge.stageIndex, status: bothDone ? STAGES[MAX_STAGE] : challenge.status });
    if (bothDone) pushNotif("🎉 Problem Solved", `"${challenge.title}" has been confirmed solved by both ${challenge.assignedUniversity} and ${challenge.industryPartner}.`);
  };
  const submitNewChallenge = (c) => {
    setChallenges((cs) => [c, ...cs]);
    pushNotif("Challenge submitted", `"${c.title}" is now under AI review.`);
    setPage("dashboard");
  };

  if (view === "landing") return (<><GlobalStyle /><LandingPage onEnter={() => setView("roleselect")} onReport={startReport} /></>);
  if (view === "roleselect") return (<><GlobalStyle /><RoleSelect onPick={enterApp} onBack={() => setView("landing")} /></>);

  const selectedChallenge = challenges.find((c) => c.id === selected);

  return (
    <div className="f-body jansetu-bg" style={{ minHeight: "100vh" }}>
      <GlobalStyle />
      <TopBar role={role} userName={userName} notifications={notifications} onSwitchRole={switchRole}
        onOpenNotif={() => setNotifOpen((o) => !o)} notifOpen={notifOpen}
        onMarkRead={(i) => setNotifications((n) => n.map((x, idx) => idx === i ? { ...x, read: true } : x))}
        onHome={() => setView("landing")} onMenu={() => {}} />
      <div style={{ display: "flex" }}>
        <Sidebar role={role} page={page} setPage={(p) => { setPage(p); setSelected(null); }} userName={userName} />
        <div style={{ flex: 1, minWidth: 0 }} onClick={() => notifOpen && setNotifOpen(false)}>
          {selectedChallenge ? (
            <ChallengeDetail
              challenge={selectedChallenge} role={role} myName={myName}
              onBack={() => setSelected(null)}
              onUpdate={updateChallenge}
              onRequestToSolve={requestToSolve}
              onAssignFromRequest={assignFromRequest}
              onFormTeam={formTeam}
              onSubmitSolution={submitSolution}
              onCollaborate={collaborate}
              onSendPrivateMessage={sendPrivateMessage}
              onMarkSolved={markSolved}
            />
          ) : (
            <>
              {role === "citizen" && page === "dashboard" && <CitizenDashboard challenges={challenges} onOpen={setSelected} onNew={() => setPage("submit")} userName={userName} />}
              {role === "citizen" && page === "submit" && <ChallengeWizard challenges={challenges} onSubmit={submitNewChallenge} onCancel={() => setPage("dashboard")} />}
              {role === "citizen" && page === "solved" && <SolvedProblems challenges={challenges} role="citizen" myName={myName} />}

              {role === "government" && (page === "dashboard" || page === "challenges") && <GovDashboard challenges={challenges} onOpen={setSelected} />}
              {role === "government" && page === "solved" && <SolvedProblems challenges={challenges} role="government" myName={myName} />}
              {role === "government" && page === "analytics" && <Analytics challenges={challenges} />}

              {role === "university" && (page === "dashboard" || page === "projects") && <UniversityDashboard challenges={challenges} onOpen={setSelected} onRequestToSolve={requestToSolve} myName={myName} />}
              {role === "university" && page === "solved" && <SolvedProblems challenges={challenges} role="university" myName={myName} />}
              {role === "university" && page === "analytics" && <Analytics challenges={challenges} />}

              {role === "industry" && (page === "dashboard" || page === "collabs") && <IndustryDashboard challenges={challenges} onOpen={setSelected} myName={myName} />}
              {role === "industry" && page === "solved" && <SolvedProblems challenges={challenges} role="industry" myName={myName} />}
              {role === "industry" && page === "analytics" && <Analytics challenges={challenges} />}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,450;9..144,600;9..144,700;9..144,800&family=Inter:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@400;500;600&display=swap');
    :root{
      --forest-deep:#12332A;
      --forest-mid:#1E4D3B;
      --forest-pale:#DCE7DD;
      --paper:#EEEDE1;
      --paper-card:#FBFAF3;
      --rust:#B24B2C;
      --gold:#C08A2E;
      --steel:#2C5A72;
      --ink:#15201A;
      --ink-soft:#54604F;
      --ink-faint:#8A9285;
      --line:#D8D3BF;
    }
    .f-display{font-family:'Fraunces',serif;}
    .f-body{font-family:'Inter',sans-serif;}
    .f-mono{font-family:'IBM Plex Mono',monospace;}
    ::selection{background:#C08A2E55;}
    .scrollbar-thin::-webkit-scrollbar{width:6px;height:6px;}
    .scrollbar-thin::-webkit-scrollbar-thumb{background:var(--line);border-radius:8px;}
    @keyframes riseIn{from{opacity:0;transform:translateY(10px);}to{opacity:1;transform:translateY(0);}}
    .rise{animation:riseIn .5s ease both;}
    @keyframes floatSlow{0%,100%{transform:translateY(0);}50%{transform:translateY(-6px);}}
    .float-slow{animation:floatSlow 4s ease-in-out infinite;}
    .hero-grid{display:grid;grid-template-columns:1.15fr 1fr;gap:20px;align-items:center;}
    @media (max-width:820px){ .hero-grid{grid-template-columns:1fr;} }
    .jansetu-bg{
      background-color:var(--paper);
      background-image:
        radial-gradient(1100px 620px at 6% -8%, rgba(30,77,59,0.10), transparent 55%),
        radial-gradient(900px 520px at 100% 4%, rgba(192,138,46,0.11), transparent 52%),
        radial-gradient(760px 460px at 46% 108%, rgba(178,75,44,0.06), transparent 55%),
        repeating-linear-gradient(115deg, rgba(30,77,59,0.025) 0px, rgba(30,77,59,0.025) 1px, transparent 1px, transparent 64px);
      background-attachment: fixed, fixed, fixed, fixed;
    }
  `}</style>
);

export const C = {
  forestDeep: "var(--forest-deep)", forestMid: "var(--forest-mid)", forestPale: "var(--forest-pale)",
  paper: "var(--paper)", paperCard: "var(--paper-card)", rust: "var(--rust)", gold: "var(--gold)",
  steel: "var(--steel)", ink: "var(--ink)", inkSoft: "var(--ink-soft)", inkFaint: "var(--ink-faint)", line: "var(--line)",
};

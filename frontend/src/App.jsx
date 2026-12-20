import { useState } from "react";
import BackendStatus from "./BackendStatus";
const navItems = [
  { icon: "◈", label: "Overview" },
  { icon: "▦", label: "My Datasets" },
  { icon: "⌘", label: "Data Intelligence" },
  { icon: "✳", label: "Pattern Discovery" },
  { icon: "◉", label: "Predictions" },
  { icon: "⌁", label: "Monitoring" },
  { icon: "◎", label: "AI Investigator" },
];

const metrics = [
  {
    label: "DATASETS ANALYZED",
    value: "0",
    change: "Upload your first dataset",
    icon: "▦",
  },
  {
    label: "PATTERNS DISCOVERED",
    value: "0",
    change: "Insights will appear here",
    icon: "✳",
  },
  {
    label: "PREDICTIONS GENERATED",
    value: "0",
    change: "Forecasting engine",
    icon: "◉",
  },
  {
    label: "ANOMALIES DETECTED",
    value: "0",
    change: "Monitoring engine",
    icon: "⌁",
  },
];

function App() {
  const [active, setActive] = useState("Overview");

  return (
    <div className="app">
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; background: #080b12; color: #edf2ff; font-family: Inter, Segoe UI, sans-serif; }
        button { font: inherit; cursor: pointer; }
        .app { min-height: 100vh; display: flex; background: #080b12; }
        .sidebar { width: 248px; min-height: 100vh; padding: 25px 16px; background: #0c111c; border-right: 1px solid #1b2637; display: flex; flex-direction: column; flex-shrink: 0; }
        .brand { display: flex; align-items: center; gap: 11px; padding: 0 10px 30px; }
        .brand-icon { width: 37px; height: 37px; display: grid; place-items: center; border-radius: 12px; background: linear-gradient(135deg,#1dd6e8,#665bff); color: white; font-size: 22px; box-shadow: 0 0 25px #3979ff55; }
        .brand-name { font-size: 19px; font-weight: 800; letter-spacing: 1.5px; }
        .brand-sub { color: #78869e; font-size: 9px; letter-spacing: 2px; margin-top: 3px; }
        .nav-label { color: #66748b; font-size: 10px; letter-spacing: 1.8px; padding: 15px 12px 10px; }
        .nav-item { width: 100%; display: flex; align-items: center; gap: 13px; padding: 12px; border: 1px solid transparent; border-radius: 9px; background: transparent; color: #94a2b9; text-align: left; font-size: 13px; margin: 3px 0; transition: .2s; }
        .nav-item:hover { background: #151e2e; color: white; }
        .nav-item.active { background: linear-gradient(90deg,#17334a,#18233c); border-color: #24506b; color: #61dff0; }
        .nav-icon { width: 19px; font-size: 17px; text-align: center; }
        .sidebar-bottom { margin-top: auto; border-top: 1px solid #1b2637; padding-top: 18px; }
        .profile { display: flex; gap: 10px; align-items: center; padding: 10px; }
        .avatar { width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center; background: #202d49; color: #7ce8f5; font-weight: 700; }
        .main { flex: 1; min-width: 0; padding: 27px 34px 40px; }
        .topbar { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #1b2637; padding-bottom: 19px; gap: 15px; }
        .breadcrumb { color: #8491a8; font-size: 12px; }
        .top-actions { display: flex; gap: 10px; align-items: center; }
        .status { color: #72dcb4; border: 1px solid #245442; background: #10251f; border-radius: 30px; padding: 7px 11px; font-size: 10px; }
        .icon-btn { background: #111a29; color: #b8c6dc; border: 1px solid #26354a; border-radius: 9px; padding: 9px 12px; }
        .welcome { display: flex; justify-content: space-between; align-items: center; gap: 20px; margin: 31px 0 25px; }
        .eyebrow { color: #5bd8eb; font-size: 10px; letter-spacing: 2.5px; font-weight: 700; }
        h1 { font-size: clamp(25px,3vw,34px); margin: 10px 0 8px; letter-spacing: -.8px; }
        .muted { color: #8491a8; font-size: 13px; line-height: 1.7; }
        .upload-btn { background: linear-gradient(110deg,#16b9d3,#5865ed); color: white; border: 0; border-radius: 9px; padding: 12px 18px; font-size: 12px; font-weight: 700; box-shadow: 0 7px 25px #3269d633; white-space: nowrap; }
        .upload-btn:hover { filter: brightness(1.13); }
        .section-heading { display: flex; justify-content: space-between; align-items: center; margin: 27px 0 14px; }
        .section-heading h2 { font-size: 14px; margin: 0; }
        .section-heading span { color: #77869e; font-size: 11px; }
        .metrics { display: grid; grid-template-columns: repeat(4,minmax(0,1fr)); gap: 13px; }
        .metric { border: 1px solid #202d40; background: linear-gradient(145deg,#111b2a,#0d1420); border-radius: 12px; padding: 17px; min-height: 135px; }
        .metric-top { display: flex; justify-content: space-between; align-items: center; color: #91a0b8; font-size: 10px; letter-spacing: .8px; }
        .metric-icon { color: #58d5eb; font-size: 19px; }
        .metric-value { font-size: 28px; font-weight: 700; margin: 16px 0 5px; }
        .metric-note { color: #6f819a; font-size: 10px; }
        .workspace { display: grid; grid-template-columns: 1.55fr 1fr; gap: 14px; }
        .panel { border: 1px solid #202d40; background: #0e1623; border-radius: 13px; padding: 19px; min-width: 0; }
        .panel h3 { font-size: 13px; margin: 0 0 5px; }
        .universe { min-height: 280px; position: relative; overflow: hidden; display: flex; align-items: center; justify-content: center; background: radial-gradient(ellipse at center,#142b45 0%,#0e1929 42%,#0e1623 75%); border-radius: 10px; margin-top: 17px; }
        .orbit { position: absolute; width: 230px; height: 100px; border: 1px solid #3c9bb966; border-radius: 50%; transform: rotate(-25deg); }
        .orbit.two { width: 290px; height: 145px; transform: rotate(35deg); border-color: #7965c966; }
        .orbit.three { width: 340px; height: 190px; transform: rotate(-55deg); border-color: #3980a844; }
        .core { width: 82px; height: 82px; display: grid; place-items: center; border-radius: 50%; font-size: 28px; background: radial-gradient(circle at 35% 30%,#76edff,#2367aa 50%,#302c87); box-shadow: 0 0 28px #29bde9aa,0 0 75px #5555ff66; z-index: 2; }
        .planet { position: absolute; width: 12px; height: 12px; border-radius: 50%; background: #58e3ed; box-shadow: 0 0 15px #58e3ed; }
        .p1 { top: 25%; left: 28%; } .p2 { top: 68%; left: 68%; background: #9b83ff; box-shadow: 0 0 15px #9b83ff; }
        .p3 { top: 25%; right: 25%; width: 8px; height: 8px; background: #ffbd78; box-shadow: 0 0 15px #ffbd78; }
        .universe-caption { position: absolute; bottom: 14px; color: #7e94b2; font-size: 10px; letter-spacing: 1px; }
        .empty { min-height: 280px; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; padding: 15px; }
        .empty-icon { width: 53px; height: 53px; border: 1px solid #29405a; border-radius: 15px; display: grid; place-items: center; font-size: 23px; color: #55d8e9; background: #142337; margin-bottom: 15px; }
        .empty strong { font-size: 13px; margin-bottom: 7px; }
        .empty p { color: #77869e; font-size: 11px; line-height: 1.7; max-width: 240px; margin: 0; }
        .footer { color: #64748b; font-size: 10px; text-align: center; padding: 28px 0 0; }
        @media(max-width:1050px) { .metrics { grid-template-columns: repeat(2,1fr); } .workspace { grid-template-columns: 1fr; } }
        @media(max-width:700px) { .sidebar { width: 66px; padding: 18px 8px; } .brand { padding: 0 5px 25px; } .brand-text,.nav-label,.nav-item span:last-child,.profile-info { display: none; } .nav-item { justify-content: center; padding: 12px 5px; } .profile { padding: 5px 0; justify-content: center; } .main { padding: 20px 14px; } .welcome { align-items: flex-start; flex-direction: column; } .metrics { grid-template-columns: 1fr 1fr; gap: 8px; } .metric { padding: 12px; } .metric-top { font-size: 8px; } .metric-value { font-size: 23px; } .topbar { flex-wrap: wrap; } }
        @media(max-width:390px) { .metrics { grid-template-columns: 1fr; } }
      `}</style>

      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">✳</div>
          <div className="brand-text">
            <div className="brand-name">PROJECT X</div>
            <div className="brand-sub">DATA INTELLIGENCE</div>
          </div>
        </div>

        <div className="nav-label">WORKSPACE</div>
        <nav>
          {navItems.map((item) => (
            <button
              key={item.label}
              className={`nav-item ${active === item.label ? "active" : ""}`}
              onClick={() => setActive(item.label)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <button className="nav-item">
            <span className="nav-icon">⚙</span>
            <span>Settings</span>
          </button>
          <div className="profile">
            <div className="avatar">X</div>
            <div className="profile-info">
              <div style={{ fontSize: 12, fontWeight: 700 }}>My Workspace</div>
              <div style={{ color: "#718098", fontSize: 10, marginTop: 3 }}>
                Free Plan · Local Preview
              </div>
            </div>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="breadcrumb">
            Workspace / <span style={{ color: "#e6efff" }}>{active}</span>
          </div>
          <div className="top-actions">
            <BackendStatus />
            <button className="icon-btn" aria-label="Notifications">
              ♧
            </button>
          </div>
        </header>

        <section className="welcome">
          <div>
            <div className="eyebrow">YOUR DATA. UNDERSTOOD.</div>
            <h1>{active === "Overview" ? "Welcome to Project X" : active}</h1>
            <p className="muted">
              {active === "Overview"
                ? "Transform raw data into meaningful intelligence."
                : `Your ${active} workspace. Upload data to begin your analysis.`}
            </p>
          </div>
          <button
            className="upload-btn"
            onClick={() =>
              alert(
                "Dataset upload will be implemented in a later development step.",
              )
            }
          >
            + &nbsp; Upload Dataset
          </button>
        </section>

        <div className="section-heading">
          <h2>Intelligence Overview</h2>
          <span>LIVE WORKSPACE · DEMO STATE</span>
        </div>

        <section className="metrics">
          {metrics.map((item) => (
            <div className="metric" key={item.label}>
              <div className="metric-top">
                <span>{item.label}</span>
                <span className="metric-icon">{item.icon}</span>
              </div>
              <div className="metric-value">{item.value}</div>
              <div className="metric-note">{item.change}</div>
            </div>
          ))}
        </section>

        <div className="section-heading">
          <h2>Explore Your Data Universe</h2>
          <span>3D ENGINE · PLANNED</span>
        </div>

        <section className="workspace">
          <div className="panel">
            <h3>Living Data Universe</h3>
            <p className="muted" style={{ fontSize: 11, margin: "5px 0 0" }}>
              A visual representation of your connected data intelligence.
            </p>
            <div className="universe">
              <div className="orbit" />
              <div className="orbit two" />
              <div className="orbit three" />
              <div className="planet p1" />
              <div className="planet p2" />
              <div className="planet p3" />
              <div className="core">✳</div>
              <div className="universe-caption">
                INTELLIGENCE CORE · AWAITING DATA
              </div>
            </div>
          </div>

          <div className="panel">
            <h3>Start Your Intelligence Journey</h3>
            <div className="empty">
              <div className="empty-icon">⇧</div>
              <strong>No datasets yet</strong>
              <p>
                Upload a CSV or Excel file. Project X will inspect its structure
                and prepare your first data intelligence report.
              </p>
            </div>
          </div>
        </section>

        <div className="footer">
          PROJECT X · AI DATA INTELLIGENCE PLATFORM · DEVELOPMENT PREVIEW
        </div>
      </main>
    </div>
  );
}

export default App;

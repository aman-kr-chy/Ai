import { useEffect, useState } from "react";
import api from "./services/api.js";

const navigation = [
  { label: "Overview", icon: "◫", active: true },
  { label: "Companies", icon: "▦" },
  { label: "Contacts", icon: "◎" },
  { label: "Leads", icon: "↗" },
  { label: "Activities", icon: "⌁" },
  { label: "Campaigns", icon: "◉" },
  { label: "Tasks", icon: "☷" },
  { label: "Notifications", icon: "♧" }
];

function App() {
  const [health, setHealth] = useState({
    loading: true,
    connected: false,
    message: "Checking API connection..."
  });

  useEffect(() => {
    let active = true;

    async function checkApi() {
      try {
        const response = await api.get("/health");
        if (!active) return;

        const databaseConnected =
          response.data?.services?.database === "connected";

        setHealth({
          loading: false,
          connected: databaseConnected,
          message: databaseConnected
            ? "API and database connected"
            : "API is responding, database is not ready"
        });
      } catch {
        if (!active) return;
        setHealth({
          loading: false,
          connected: false,
          message: "Cannot reach the API. Start the backend and check VITE_API_URL."
        });
      }
    }

    checkApi();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="/" aria-label="MarketPulse home">
          <span className="brand-mark">M</span>
          <span>
            <strong>marketpulse</strong>
            <small>INTELLIGENCE WORKSPACE</small>
          </span>
        </a>

        <div className="workspace-label">WORKSPACE</div>
        <nav className="navigation" aria-label="Main navigation">
          {navigation.map((item) => (
            <a
              className={item.active ? "nav-item active" : "nav-item disabled"}
              href={item.active ? "/" : "#"}
              key={item.label}
              onClick={(event) => {
                if (!item.active) event.preventDefault();
              }}
              aria-disabled={!item.active}
              title={item.active ? undefined : "Module planned for a later phase"}
            >
              <span className="nav-icon" aria-hidden="true">{item.icon}</span>
              {item.label}
              {!item.active && <span className="soon-label">Soon</span>}
            </a>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="avatar">AK</div>
          <div>
            <strong>Project workspace</strong>
            <small>Development mode</small>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <span className="eyebrow">WORKSPACE / OVERVIEW</span>
            <h1>Good work starts with clarity.</h1>
          </div>
          <span className="environment-pill">LOCAL DEVELOPMENT</span>
        </header>

        <section className="welcome-panel">
          <div className="welcome-copy">
            <span className="eyebrow light">MARKETPULSE FOUNDATION</span>
            <h2>Your sales intelligence workspace is taking shape.</h2>
            <p>
              This is the starting point for account management, lead
              prioritization, website engagement tracking, and campaign analytics.
            </p>
          </div>
          <div className="welcome-graphic" aria-hidden="true">
            <div className="graphic-ring ring-one" />
            <div className="graphic-ring ring-two" />
            <div className="graphic-core">M</div>
          </div>
        </section>

        <section className="section-heading">
          <div>
            <span className="eyebrow">PROJECT FOUNDATION</span>
            <h2>Implementation status</h2>
          </div>
          <span className="phase-label">Phase 1 · Setup</span>
        </section>

        <div className="status-grid">
          <article className="status-card">
            <div className="status-card-top">
              <span className="status-icon">⌘</span>
              <span className="status-tag complete">Created</span>
            </div>
            <h3>React frontend</h3>
            <p>Vite workspace, application shell, navigation, and API client.</p>
          </article>

          <article className="status-card">
            <div className="status-card-top">
              <span className="status-icon">⌁</span>
              <span className="status-tag complete">Created</span>
            </div>
            <h3>Express backend</h3>
            <p>Server setup, security middleware, health route, and error handling.</p>
          </article>

          <article className="status-card">
            <div className="status-card-top">
              <span className="status-icon">◈</span>
              <span className={health.connected ? "status-tag complete" : "status-tag pending"}>
                {health.loading ? "Checking" : health.connected ? "Connected" : "Not connected"}
              </span>
            </div>
            <h3>MongoDB connection</h3>
            <p>{health.message}</p>
          </article>
        </div>

        <section className="next-panel">
          <div>
            <span className="eyebrow">UP NEXT</span>
            <h2>Authentication & role-based access</h2>
            <p>
              The next milestone adds user registration, secure login, JWT
              session handling, and permissions for the four MarketPulse roles.
            </p>
          </div>
          <span className="next-arrow" aria-hidden="true">→</span>
        </section>

        <footer className="footer">
          <span>MarketPulse · Build. Analyze. Prioritize. Convert.</span>
          <span>Foundation build · v0.1.0</span>
        </footer>
      </main>
    </div>
  );
}

export default App;

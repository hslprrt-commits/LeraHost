"use client";

import { useState } from "react";

type Tab = "overview" | "web" | "games" | "hosts";
const navigation: { id: Tab; label: string; icon: string }[] = [
  { id: "overview", label: "Overview", icon: "⌂" },
  { id: "web", label: "Web Hosting", icon: "▤" },
  { id: "games", label: "Game Servers", icon: "◈" },
  { id: "hosts", label: "Host Devices", icon: "▣" }
];

export default function Home() {
  const [active, setActive] = useState<Tab>("overview");
  const [notice, setNotice] = useState("");
  const label = navigation.find((item) => item.id === active)?.label ?? "Overview";

  function notify(message: string) {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 3200);
  }

  return (
    <main className="shell">
      <aside className="sidebar">
        <a className="brand" href="#">
          <span className="brand-mark">L</span>
          <span><b>LeraHost</b><small>HOSTING PLATFORM</small></span>
        </a>
        <div className="nav-caption">WORKSPACE</div>
        <nav className="nav-list" aria-label="Main navigation">
          {navigation.map((item) => (
            <button key={item.id} className={`nav-item ${active === item.id ? "active" : ""}`} onClick={() => setActive(item.id)}>
              <span className="nav-icon">{item.icon}</span>{item.label}
              {item.id === "hosts" && <span className="nav-count">0</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="connection-card"><span className="connection-dot" /><div><b>Control plane</b><small>Dashboard preview</small></div></div>
          <div className="profile"><div className="avatar">LH</div><div><b>Workspace owner</b><small>Personal workspace</small></div><span className="more">···</span></div>
        </div>
      </aside>

      <section className="main">
        <header className="topbar">
          <div className="breadcrumb">Workspace <span>/</span> {label}</div>
          <div className="top-actions"><span className="environment"><i /> Development</span><button className="icon-button" aria-label="Notifications" onClick={() => notify("No new notifications.")}>♧</button><div className="avatar">LH</div></div>
        </header>

        <div className="content">
          <div className="welcome-row">
            <div><div className="eyebrow">HOSTING CONTROL CENTER</div><h1>{active === "overview" ? "Your infrastructure, simplified." : label}</h1>
              <p className="subtitle">{active === "overview" ? "Manage web projects, game servers, and connected host devices." : "Your resources will appear here when a host agent is connected."}</p></div>
            <button className="primary-button" onClick={() => notify("Provisioning is not connected yet. This is the initial dashboard.")}>＋ New service</button>
          </div>

          <div className="notice-banner"><span className="info-mark">i</span><div><b>Preview environment</b><p>The dashboard interface is ready for integration. Hosting services are not connected yet.</p></div><span className="phase">PHASE 1</span></div>

          <div className="section-heading"><div><h2>Infrastructure overview</h2><p>A quick look at your hosting network.</p></div><span className="live-label">LIVE DATA · NOT CONNECTED</span></div>
          <div className="stats-grid">
            <article className="stat-card"><div className="stat-top"><span>Web projects</span><span className="stat-icon purple">▤</span></div><strong>0</strong><small>No projects deployed</small></article>
            <article className="stat-card"><div className="stat-top"><span>Game servers</span><span className="stat-icon blue">◈</span></div><strong>0</strong><small>No game servers created</small></article>
            <article className="stat-card"><div className="stat-top"><span>Connected hosts</span><span className="stat-icon green">▣</span></div><strong>0</strong><small>Waiting for host agents</small></article>
            <article className="stat-card"><div className="stat-top"><span>Network status</span><span className="stat-icon amber">⌁</span></div><strong className="not-linked">Not linked</strong><small>Host network is not configured</small></article>
          </div>

          <div className="section-heading resource-heading"><div><h2>{active === "hosts" ? "Host devices" : active === "games" ? "Game servers" : active === "web" ? "Web projects" : "Your services"}</h2><p>Resources will be listed here after the backend is connected.</p></div><button className="text-button" onClick={() => notify("There are no services to refresh.")}>↻ Refresh</button></div>
          <div className="empty-state"><div className="empty-icon">▱</div><h3>Nothing here yet</h3><p>Connect a host device or deploy a service to see your hosting resources here.</p><button className="secondary-button" onClick={() => setActive("hosts")}>Explore host devices <span>→</span></button></div>
          <footer className="footer"><span>© 2026 LeraHost</span><span><i /> All systems awaiting setup</span><span>Built for distributed hosting</span></footer>
        </div>
      </section>
      {notice && <div className="toast" role="status">{notice}</div>}
    </main>
  );
}

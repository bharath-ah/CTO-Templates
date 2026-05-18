import { useState } from "react";
import "./App.css";

/* ---------- ASSETS ---------- */
import nextLogo from "./assets/landingicons/IntelReg.svg";
import iconStatic from "./assets/landingicons/Vector.svg";
import iconAnimated from "./assets/landingicons/Vector (1).svg";
import iconOrbit from "./assets/landingicons/Vector (2).svg";
import frameImg from "./assets/landingicons/frame_img.png";

/* ---------- TILE DATA ---------- */
const TILES = [
  {
    id: 1,
    icon: iconStatic,
    iconBg: "#c97a00",
    clickable: true,
    title: "Enterprise Architecture & Standards",
    desc: "The rules of the road for how we build – Comprehensive Standards, Agentic Frameworks, and Governance Protocols for the Modern AI Stack",
    overview:
      "This pillar establishes the foundational standards and governance that govern how technology is built across the enterprise. It ensures that every architecture decision, whether for a new product, a GenAI integration, or a platform migration, meets consistent benchmarks for engineering rigor, security, scalability, and operational readiness. This is the function that sets the rules of the road for how we build, and the guardrails that prevent costly rework downstream.",
    scope: [
      "Enterprise GenAI Reference Architecture – defining the approved patterns, components, and deployment standards for all GenAI workloads",
      "Enterprise architecture principles and target patterns – the governing design philosophy for systems across all BUs",
      "Engineering rigor standards covering security, scalability, and operational readiness requirements",
    ],
    contacts: [{ name: "Satish Kore", email: "Satish.kore@indegene.com" }],
    resources: [
      {
        name: "Enterprise GenAI Reference Architecture",
        url: "https://indegene123-my.sharepoint.com/:b:/g/personal/anush_bulusu_indegene_com/IQD5xDU5gTkpT5R-Plzg6I3UAQEgnkCQuk0NiuK2DMCZNOQ?e=lpjWvI",
      },
    ],
  },
  {
    id: 2,
    icon: iconAnimated,
    iconBg: "#c97a00",
    clickable: true,
    title: "BU Engagement & Innovation Governance",
    desc: "How BUs and the CTO office work together – the operating model and governance framework for BU-led innovation",
    overview:
      "Technology strategy only lands if the Business Units are engaged, aligned, and supported in execution. This pillar defines how the CTO office partners with BU teams, from how innovations are proposed and funded, to how the CTO office intervenes when things go off track. It is the connective tissue between central technology leadership and distributed BU execution.",
    scope: [
      "BU Teams engagement model",
      "Engagement policy and governance framework",
      "CTO intervention and review checkpoints",
    ],
    contacts: [{ name: "Satish Kore", email: "satish.kore@indegene.com" }],
    resources: [{ name: "BU led innovation – Operating Model", url: "#" }],
  },
  {
    id: 3,
    icon: iconStatic,
    iconBg: "#c97a00",
    clickable: true,
    title: "Architecture Review Board (ARB)",
    desc: "The peer-review process that catches architectural problems before they are built in – submit early, ship with confidence.",
    overview:
      "The Architecture Review Board ensures robust, scalable, and compliant system design in a regulated life sciences environment...",
    scope: [
      "Review of functional and non-functional requirements, security, performance, and integration",
      "Baseline design enforcement",
      "Controlled change management",
      "Early risk mitigation",
      "Production readiness validation",
      "Stakeholder alignment",
      "Standardisation of practices",
      "Regulatory compliance assurance",
    ],
    contacts: [{ name: "Nishant Rao", email: "nishant.rao@indegene.com" }],
    resources: [{ name: "ARB Link", url: "https://indegene123-my.sharepoint.com" }],
  },
  {
    id: 4,
    icon: iconAnimated,
    iconBg: "#c97a00",
    clickable: true,
    title: "Code Repository Standards & Guardrails",
    desc: "Consistent, secure, and enforceable standards for how every team structures, governs, and protects their code repositories",
    overview:
      "Code repository standards maintain security, quality, and compliance...",
    scope: [
      "Identity verification and access control",
      "Branch protection and code reviews",
      "Automated checks and scanning",
      "Prevent unauthorized access",
      "Policy adherence",
      "Quality gates",
      "Traceability and audit readiness",
      "Consistent standards",
    ],
    contacts: [{ name: "Nishanth Rao", email: "nishanth.rao@indegene.com" }],
    resources: [{ name: "Repo Standards Link", url: "https://indegene123-my.sharepoint.com" }],
  },
  {
    id: 5,
    icon: iconOrbit,
    iconBg: "#c97a00",

    title: "Engineering Excellence & Operational Metrics",
    desc: "Making quality visible – DORA metrics, delivery KPIs, and scorecards that tell you exactly where engineering stands across the enterprise",
    overview:
      "This pillar makes engineering quality visible and measurable across the enterprise. It establishes the metrics framework, reporting cadence, and performance benchmarks that ensure every engineering team is held accountable to consistent standards of delivery, reliability, and operational health.",
    scope: [
      "DORA metrics implementation and tracking across all engineering teams",
      "Delivery KPIs and engineering scorecards per BU",
      "Operational health dashboards and alerting",
    ],
    contacts: [{ name: "Satish Kore", email: "Satish.kore@indegene.com" }],
    resources: [{ name: "Engineering Metrics Framework", url: "#" }],
  },
  {
    id: 6,
    icon: iconStatic,
    iconBg: "#c97a00",
    title: "GenAI Platform & Reusable Assets",
    desc: "Stop building from scratch – shared AI agents, approved components, and enterprise knowledge repositories your team can use today.",
    overview:
      "This pillar accelerates GenAI adoption across the enterprise by providing a library of reusable, pre-approved components, agents, and knowledge repositories. Teams no longer need to rebuild common capabilities from scratch – they can leverage shared infrastructure and proven patterns to move faster and more safely.",
    scope: [
      "Shared GenAI agent library and approved component catalog",
      "Enterprise knowledge repository and RAG infrastructure",
      "Platform tooling and deployment standards for GenAI workloads",
    ],
    contacts: [{ name: "Satish Kore", email: "Satish.kore@indegene.com" }],
    resources: [{ name: "GenAI Platform Documentation", url: "#" }],
  },
  {
    id: 7,
    icon: iconAnimated,
    iconBg: "#c97a00",
    disabled: true,
    title: "Governance, Compliance & Readiness",
    desc: "The gate every initiative must pass – security, production readiness, release controls, and audit tracking so nothing ships unprepared.",
    overview:
      "This pillar is the enterprise-wide gate that every initiative must pass before reaching production. It provides structured security reviews, production readiness checklists, and audit tracking mechanisms that protect the enterprise from unplanned risk and ensure accountability at every stage of delivery.",
    scope: [
      "Security and compliance review gates for all initiatives",
      "Production readiness checklists and certification",
      "Release controls and audit trail management",
    ],
    contacts: [{ name: "Satish Kore", email: "Satish.kore@indegene.com" }],
    resources: [{ name: "Governance & Compliance Framework", url: "#" }],
  },
  {
    id: 8,
    icon: iconOrbit,
    iconBg: "#c97a00",
    title: "Executive Insights & Decision Support",
    desc: "One view of the entire technology portfolio – what is moving, what is at risk, and where leadership attention is needed most.",
    disabled: true,
    overview:
      "This pillar aggregates signals from across the CTO function to give senior leadership a consolidated, real-time view of the technology portfolio. It surfaces risks early, highlights strategic progress, and directs executive attention to the decisions and escalations that require their involvement.",
    scope: [
      "Executive technology portfolio dashboard",
      "Risk identification and escalation reporting",
      "Strategic initiative tracking and decision support tooling",
    ],
    contacts: [{ name: "Satish Kore", email: "Satish.kore@indegene.com" }],
    resources: [{ name: "Executive Dashboard", url: "#" }],
  },
  
];

export default function Home() {
  const [activeTile, setActiveTile] = useState(null);

  return (
    <div className="home-root">
      {/* ======= Top Bar ======= */}
      <header className="topbar">
        <div className="topbar-left">
          {/* <img src={nextLogo} alt="NEXT" className="next-logo" /> */}
          <div className="topbar-title">
           <span>CTO <br /> Lens</span>
         
            
          </div>
        </div>
      </header>

      {/* ======= Main Container ======= */}
      <div className="home-container">

        {/* ======= Hero Banner ======= */}
        <section
          className="hero hero-center"
          style={{
            backgroundImage: `linear-gradient(rgba(57, 86, 124, 0.35), rgba(81, 112, 151, 0.35)), url(${frameImg})`,
          }}
          
        >
          <div className="hero-content">
            <h1 className="hero-main-title">CTO LENS</h1>
            <p className="hero-main-sub">
              Explore our innovative solutions and services. See what&apos;s moving across the
              technology organisation
            </p>
          </div>
        </section>


        {/* ======= Search Input ======= */}
        <div className="search-wrapper">
          <input
            type="text"
            placeholder="What are you looking for"
            className="search-input"
          />
          <svg
            className="mic-icon"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect x="9" y="2" width="6" height="12" rx="3" stroke="#9ca3af" strokeWidth="1.8" />
            <path d="M5 10a7 7 0 0014 0" stroke="#9ca3af" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="12" y1="21" x2="12" y2="17" stroke="#9ca3af" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="9" y1="21" x2="15" y2="21" stroke="#9ca3af" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <button className="search-send-btn" type="button" aria-label="Search">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        {/* ======= Tiles Grid ======= */}
        <section className="tiles-grid">
          {TILES.map((tile) =>
            tile.clickable ? (
              <button
                key={tile.id}
                type="button"
                className="tile-vert"
                onClick={() => setActiveTile(tile)}
              >
                <span className="tile-icon" style={{ background: tile.iconBg }}>
                  <img src={tile.icon} alt="" className="tile-icon-img" />
                </span>
                <span className="tile-title">{tile.title}</span>
                <span className="tile-desc">{tile.desc}</span>
              </button>
            ) : (
              <div
                key={tile.id}
                className={`tile-vert tile-static${tile.disabled ? " tile-disabled" : ""}`}
              >
                <span className="tile-icon" style={{ background: tile.iconBg }}>
                  <img src={tile.icon} alt="" className="tile-icon-img" />
                </span>
                <span className="tile-title">{tile.title}</span>
                <span className="tile-desc">
                  {tile.desc}
                  {tile.disabled && (
                    <>
                      <br />
                      <br />
                      Coming soon....
                    </>
                  )}
                </span>
              </div>
            )
          )}
        </section>

        {/* ======= Footer ======= */}
        <footer className="page-foot">© 2026 Indegene. All Rights Reserved.</footer>
      </div>

      {/* ======= Overlay Modal ======= */}
      {activeTile && (
        <div className="overlay-backdrop" onClick={() => setActiveTile(null)}>
          <div className="overlay-modal" onClick={(e) => e.stopPropagation()}>

            {/* Header */}
            <div className="overlay-header">
              <span className="overlay-icon" style={{ background: activeTile.iconBg }}>
                <img src={activeTile.icon} alt="" className="tile-icon-img" />
              </span>
              <div className="overlay-header-text">
                <h2 className="overlay-title">{activeTile.title}</h2>
                <p className="overlay-subtitle">{activeTile.desc}</p>
              </div>
            </div>

            <hr className="overlay-divider" />

            {/* Overview */}
            <div className="overlay-section">
              <h3 className="overlay-section-title">Overview</h3>
              <p className="overlay-section-text">{activeTile.overview}</p>
            </div>

            {/* Scope */}
            <div className="overlay-section">
              <h3 className="overlay-section-title">Scope</h3>
              <ul className="overlay-scope-list">
                {activeTile.scope.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            {/* Key Contacts */}
            <div className="overlay-section">
              <h3 className="overlay-section-title">Key Contacts</h3>
              <div className="overlay-contacts">
                {activeTile.contacts.map((c, i) => (
                  <div key={i} className="overlay-contact-card">
                    <span className="overlay-contact-name">{c.name}</span>
                    <span className="overlay-contact-email">{c.email}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Document / Resource */}
            <div className="overlay-section">
              <h3 className="overlay-section-title">Document / Resource</h3>
              <div className="overlay-resources">
                {activeTile.resources.map((r, i) => (
                  <a
                    key={i}
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="overlay-resource-row"
                  >
                    <span className="overlay-resource-icon">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <rect x="4" y="2" width="12" height="18" rx="2" stroke="#6b7280" strokeWidth="1.8" />
                        <path d="M14 2v5h5" stroke="#6b7280" strokeWidth="1.8" />
                        <line x1="8" y1="10" x2="16" y2="10" stroke="#6b7280" strokeWidth="1.5" />
                        <line x1="8" y1="13" x2="16" y2="13" stroke="#6b7280" strokeWidth="1.5" />
                        <line x1="8" y1="16" x2="13" y2="16" stroke="#6b7280" strokeWidth="1.5" />
                      </svg>
                    </span>
                    <span className="overlay-resource-name">{r.name}</span>
                    <span className="overlay-resource-arrow">↗</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="overlay-footer">
              <button
                className="overlay-close-btn"
                type="button"
                onClick={() => setActiveTile(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

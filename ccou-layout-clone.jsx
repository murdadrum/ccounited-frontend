import { useState } from "react";

const MOCK_APPS = [
  { id: 1, title: "Quality Engineer", company: "Casca", location: "San Francisco", date: "May 20, 2026", salary: null, resume: "QA Engineer", agent: "Jacolien", status: "For Review", url: "https://example.com/job/1" },
  { id: 2, title: "QA Automation Engineer – Web, API & Accessibility", company: "HTC Global Services", location: "Phoenix, AZ / Remote", date: "May 20, 2026", salary: null, resume: "QA Engineer", agent: "Jacolien", status: "For Review", url: "https://www.htcinc.com/job-detail/?jobcode=242101&board=177&board_type=3" },
  { id: 3, title: "Senior QA Engineer (Automation / SDET)", company: "Level All", location: "New York, NY", date: "May 20, 2026", salary: null, resume: "QA Engineer", agent: "Jacolien", status: "For Review", url: "https://example.com/job/3" },
  { id: 4, title: "QA Engineer II (Datagrid)", company: "Procore Technologies", location: "San Francisco Bay Area", date: "May 20, 2026", salary: null, resume: "QA Engineer", agent: "Jacolien", status: "For Review", url: "https://example.com/job/4" },
  { id: 5, title: "Automation QA Engineer", company: "Meridian Health", location: "Remote", date: "May 19, 2026", salary: "$110k – $130k", resume: "QA Engineer", agent: "Jacolien", status: "Applied", url: "https://example.com/job/5" },
  { id: 6, title: "SDET II – Platform Testing", company: "Stripe", location: "San Francisco, CA", date: "May 18, 2026", salary: "$140k – $170k", resume: "QA Engineer", agent: "Jacolien", status: "Applied", url: "https://example.com/job/6" },
  { id: 7, title: "QA Lead – Mobile & API", company: "DoorDash", location: "Remote", date: "May 17, 2026", salary: null, resume: "QA Engineer", agent: "Jacolien", status: "Rejected", url: "https://example.com/job/7" },
  { id: 8, title: "Test Automation Engineer", company: "Waymo", location: "Mountain View, CA", date: "May 16, 2026", salary: null, resume: "QA Engineer", agent: "Jacolien", status: "Rejected", url: "https://example.com/job/8" },
];

const STATUS_COLORS = {
  "For Review": { bg: "#2a3a5c", text: "#7eb3f7", border: "#3a5a8c" },
  Applied: { bg: "#1e3a2e", text: "#4caf8a", border: "#2a5a42" },
  Interview: { bg: "#3a2a5c", text: "#a07ef7", border: "#5a3a8c" },
  Offers: { bg: "#3a3a1e", text: "#c8a84b", border: "#5a5a2a" },
  Rejected: { bg: "#3a1e1e", text: "#e07070", border: "#5a2a2a" },
  "Working on it": { bg: "#1e3a3a", text: "#4cb8c8", border: "#2a5a5a" },
  Approved: { bg: "#1e3a2e", text: "#4caf8a", border: "#2a5a42" },
  "Job Closed": { bg: "#2a2a2a", text: "#888888", border: "#444444" },
};

const NAV_ITEMS = [
  { key: "dashboard", label: "Dashboard", sub: "Overview & stats", icon: "⊞" },
  { key: "applications", label: "Applications", sub: "Track jobs", icon: "💼" },
  { key: "career-tools", label: "Career Tools", sub: "Resume & letters", icon: "📄" },
  { key: "my-agent", label: "My Agent", sub: "Contact & updates", icon: "👤" },
  { key: "settings", label: "Settings", sub: "Preferences", icon: "⚙️" },
];

const TABS = [
  { key: "all", label: "All", count: 27 },
  { key: "requests", label: "Requests", count: 0 },
  { key: "followups", label: "Follow-Ups", count: 0 },
  { key: "applied", label: "Applied", count: 15 },
  { key: "review", label: "For Review", count: 10 },
  { key: "working", label: "Working on it", count: 0 },
  { key: "approved", label: "Approved", count: 0 },
  { key: "interview", label: "Interview", count: 0 },
  { key: "offers", label: "Offers", count: 0 },
  { key: "rejected", label: "Rejected", count: 2 },
  { key: "closed", label: "Job Closed", count: 0 },
];

function StatusBadge({ status }) {
  const c = STATUS_COLORS[status] || STATUS_COLORS["For Review"];
  return (
    <span style={{
      background: c.bg, color: c.text, border: `1px solid ${c.border}`,
      borderRadius: 4, padding: "2px 8px", fontSize: 11, fontWeight: 500, whiteSpace: "nowrap"
    }}>{status}</span>
  );
}

function StarIcon({ size = 32 }) {
  const cx = size / 2, cy = size / 2, n = 7;
  const outerR = size * 0.46, innerR = size * 0.21;
  const points = [];
  for (let i = 0; i < n * 2; i++) {
    const angle = (i * Math.PI) / n - Math.PI / 2;
    const r = i % 2 === 0 ? outerR : innerR;
    points.push([cx + r * Math.cos(angle), cy + r * Math.sin(angle)]);
  }
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <polygon points={points.map(p => p.join(",")).join(" ")} fill="#3b9ef7" />
    </svg>
  );
}

function AuthPage({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("••••••••");

  return (
    <div style={{
      minHeight: "100vh", background: "radial-gradient(ellipse at 20% 50%, #0d1f3c 0%, #0a0e1a 50%, #1a0a0a 100%)",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      fontFamily: "'Inter', system-ui, sans-serif", position: "relative", overflow: "hidden"
    }}>
      <div style={{ position: "absolute", top: 16, right: 16, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 8, padding: "6px 10px", color: "#aaa", fontSize: 16, cursor: "pointer" }}>🌙</div>
      <div style={{ position: "absolute", top: 80, left: 90, width: 8, height: 8, borderRadius: "50%", background: "#3b9ef7", opacity: 0.6 }} />
      <div style={{ position: "absolute", top: 300, right: 200, width: 10, height: 10, borderRadius: "50%", background: "#e07050", opacity: 0.5 }} />
      <div style={{ position: "absolute", bottom: 200, left: 300, width: 6, height: 6, borderRadius: "50%", background: "#3b9ef7", opacity: 0.4 }} />
      <div style={{ position: "absolute", bottom: 100, right: 400, width: 12, height: 12, borderRadius: "50%", background: "#e07050", opacity: 0.6 }} />

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 24 }}>
        <div style={{ width: 56, height: 56, background: "#2a7ef5", borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
          <span style={{ color: "white", fontSize: 22, fontWeight: 700, letterSpacing: -1 }}>CA</span>
        </div>
        <h1 style={{ margin: 0, fontSize: 28, fontWeight: 700, color: "white" }}>
          Career <span style={{ color: "#e07840" }}>Agents</span>
        </h1>
        <p style={{ margin: "6px 0 0", color: "#8899aa", fontSize: 14 }}>Expert human agents, personalized service</p>
      </div>

      <div style={{ width: 400, background: "#111827", border: "1px solid #1e2a3a", borderRadius: 12, overflow: "hidden" }}>
        <div style={{ height: 3, background: "linear-gradient(90deg, #2a7ef5, #e07840)" }} />
        <div style={{ padding: "28px 32px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginBottom: 20 }}>
            <span style={{ fontSize: 14 }}>✦</span>
            <span style={{ color: "#3b9ef7", fontSize: 13 }}>Welcome back</span>
          </div>
          <h2 style={{ margin: "0 0 6px", color: "white", fontSize: 22, fontWeight: 700, textAlign: "center" }}>Sign in to continue</h2>
          <p style={{ margin: "0 0 24px", color: "#667788", fontSize: 13, textAlign: "center" }}>Enter your credentials to access your account</p>

          <label style={{ display: "block", marginBottom: 6, color: "#ccd0d8", fontSize: 13, fontWeight: 500 }}>
            <span style={{ marginRight: 6 }}>✉</span> Email address
          </label>
          <input
            value={email} onChange={e => setEmail(e.target.value)}
            placeholder="you@example.com"
            style={{ width: "100%", background: "#0d1520", border: "1px solid #1e2d40", borderRadius: 8, padding: "10px 14px", color: "#ccd0d8", fontSize: 14, marginBottom: 18, boxSizing: "border-box", outline: "none" }}
          />

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
            <label style={{ color: "#ccd0d8", fontSize: 13, fontWeight: 500 }}>
              <span style={{ marginRight: 6 }}>🔒</span> Password
            </label>
            <span style={{ color: "#3b9ef7", fontSize: 12, cursor: "pointer" }}>Forgot password?</span>
          </div>
          <input
            type="password" value={password} onChange={e => setPassword(e.target.value)}
            style={{ width: "100%", background: "#0d1520", border: "1px solid #1e2d40", borderRadius: 8, padding: "10px 14px", color: "#ccd0d8", fontSize: 14, marginBottom: 24, boxSizing: "border-box", outline: "none" }}
          />

          <button
            onClick={onLogin}
            style={{ width: "100%", background: "#2a7ef5", border: "none", borderRadius: 8, padding: "12px", color: "white", fontSize: 15, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}
          >
            Sign in →
          </button>

          <div style={{ marginTop: 20, textAlign: "center" }}>
            <div style={{ fontSize: 10, letterSpacing: 2, color: "#445566", marginBottom: 6 }}>SECURE LOGIN</div>
            <p style={{ margin: 0, fontSize: 12, color: "#445566", lineHeight: 1.5 }}>
              Protected by enterprise-grade security.<br />Your data is encrypted and secure.
            </p>
          </div>
        </div>
      </div>
      <p style={{ marginTop: 24, color: "#334455", fontSize: 12 }}>© 2026 Career Agents. All rights reserved.</p>
    </div>
  );
}

function AppRow({ app, onClick }) {
  return (
    <div
      onClick={() => onClick(app)}
      style={{ background: "#0d1520", border: "1px solid #1a2535", borderRadius: 8, padding: "14px 18px", marginBottom: 6, cursor: "pointer", display: "flex", alignItems: "center", gap: 12, transition: "border-color 0.15s" }}
      onMouseEnter={e => e.currentTarget.style.borderColor = "#2a4060"}
      onMouseLeave={e => e.currentTarget.style.borderColor = "#1a2535"}
    >
      <span style={{ fontSize: 16, opacity: 0.5 }}>👁</span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <span style={{ color: "#dde4ee", fontSize: 14, fontWeight: 500 }}>{app.title}</span>
          <StatusBadge status={app.status} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 4, flexWrap: "wrap" }}>
          <span style={{ color: "#667788", fontSize: 12 }}>{app.company}</span>
          <span style={{ color: "#445566", fontSize: 12 }}>·</span>
          <span style={{ color: "#667788", fontSize: 12 }}>{app.location}</span>
          <span style={{ color: "#445566", fontSize: 12 }}>·</span>
          <span style={{ color: "#667788", fontSize: 12 }}>{app.date}</span>
          <span style={{ color: app.salary ? "#4caf8a" : "#e05050", fontSize: 12 }}>{app.salary || "No salary"}</span>
          <span style={{ background: "#0d1e30", border: "1px solid #1a3050", borderRadius: 4, padding: "1px 8px", color: "#5588cc", fontSize: 11 }}>📋 {app.resume}</span>
          <span style={{ color: "#667788", fontSize: 12 }}>👤 {app.agent}</span>
          <a href={app.url} onClick={e => e.stopPropagation()} target="_blank" rel="noreferrer" style={{ color: "#3b9ef7", fontSize: 12, textDecoration: "none" }}>🔗 Job Link</a>
        </div>
      </div>
    </div>
  );
}

function DetailModal({ app, onClose, onEdit }) {
  const [comment, setComment] = useState("");
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}>
      <div style={{ background: "#111827", border: "1px solid #1e2a3a", borderRadius: 12, width: 500, maxHeight: "85vh", overflow: "auto", padding: "28px 28px 24px" }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 16 }}>
          <div style={{ display: "flex", align: "center", gap: 10 }}>
            <span style={{ fontSize: 18, opacity: 0.7 }}>👁</span>
            <h2 style={{ margin: 0, color: "white", fontSize: 17, fontWeight: 600 }}>{app.title}</h2>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "#667788", fontSize: 18, cursor: "pointer", lineHeight: 1 }}>✕</button>
        </div>

        <div style={{ marginBottom: 16 }}>
          <div style={{ color: "#dde4ee", fontSize: 15, fontWeight: 600, marginBottom: 2 }}>{app.company}</div>
          <div style={{ color: "#667788", fontSize: 13 }}>{app.location}</div>
        </div>

        <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
          <StatusBadge status={app.status} />
          <button onClick={onEdit} style={{ background: "none", border: "1px solid #2a3a50", borderRadius: 6, padding: "4px 12px", color: "#ccd0d8", fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
            ✏️ Edit
          </button>
          <button style={{ background: "none", border: "1px solid #3a1e1e", borderRadius: 6, padding: "4px 12px", color: "#e07070", fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
            🗑 Delete
          </button>
        </div>

        <div style={{ background: "#0d1520", border: "1px solid #1a2535", borderRadius: 8, padding: "16px", marginBottom: 20 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px 0" }}>
            <div>
              <div style={{ fontSize: 10, color: "#445566", letterSpacing: 1.5, marginBottom: 4 }}>SALARY RANGE</div>
              <div style={{ color: "#ccd0d8", fontSize: 14 }}>{app.salary || "—"}</div>
            </div>
            <div>
              <div style={{ fontSize: 10, color: "#445566", letterSpacing: 1.5, marginBottom: 4 }}>APPLIED DATE</div>
              <div style={{ color: "#ccd0d8", fontSize: 13 }}>2026-05-20T14:46:27.471Z</div>
            </div>
            <div>
              <div style={{ fontSize: 10, color: "#445566", letterSpacing: 1.5, marginBottom: 4 }}>APPLIED BY</div>
              <div style={{ color: "#ccd0d8", fontSize: 14, display: "flex", alignItems: "center", gap: 6 }}>
                <span>👤</span> {app.agent}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 10, color: "#445566", letterSpacing: 1.5, marginBottom: 4 }}>JOB LISTING</div>
              <a href={app.url} target="_blank" rel="noreferrer" style={{ color: "#3b9ef7", fontSize: 14, textDecoration: "none" }}>View Original 🔗</a>
            </div>
            <div>
              <div style={{ fontSize: 10, color: "#445566", letterSpacing: 1.5, marginBottom: 4 }}>RESUME USED</div>
              <div style={{ color: "#ccd0d8", fontSize: 14, display: "flex", alignItems: "center", gap: 6 }}>
                <span>📋</span> {app.resume}
              </div>
            </div>
          </div>
        </div>

        <div style={{ marginBottom: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
            <div style={{ width: 3, height: 16, background: "#3b9ef7", borderRadius: 2 }} />
            <span style={{ color: "#dde4ee", fontSize: 14, fontWeight: 600 }}>Job Description</span>
          </div>
          <div style={{ background: "#0d1520", border: "1px solid #1a2535", borderRadius: 8, height: 48 }} />
        </div>

        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 10 }}>
            <span style={{ fontSize: 14 }}>💬</span>
            <span style={{ color: "#dde4ee", fontSize: 14, fontWeight: 600 }}>Comments</span>
          </div>
          <div style={{ textAlign: "center", color: "#445566", fontSize: 13, padding: "16px 0 20px" }}>
            No comments yet. Be the first to add one!
          </div>
          <div style={{ display: "flex", background: "#0d1520", border: "1px solid #1a2535", borderRadius: 8, overflow: "hidden" }}>
            <input
              value={comment} onChange={e => setComment(e.target.value)}
              placeholder="Add a comment..."
              style={{ flex: 1, background: "none", border: "none", padding: "12px 14px", color: "#ccd0d8", fontSize: 13, outline: "none" }}
            />
            <button style={{ background: "none", border: "none", padding: "0 14px", color: "#3b9ef7", cursor: "pointer", fontSize: 16 }}>➤</button>
          </div>
        </div>
      </div>
    </div>
  );
}

const STATUSES = ["For Review", "Requests", "Follow-Ups", "Applied", "Working on it", "Approved", "Interview", "Offers", "Rejected", "Job Closed"];
const RESUMES = ["QA Engineer", "Senior QA Engineer", "SDET", "Automation Engineer"];

function EditModal({ app, onClose }) {
  const [form, setForm] = useState({
    title: app.title, company: app.company, location: app.location,
    url: app.url, salary: app.salary || "", resume: app.resume, status: app.status, description: ""
  });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1100 }}>
      <div style={{ background: "#111827", border: "1px solid #1e2a3a", borderRadius: 12, width: 480, maxHeight: "90vh", overflow: "auto", padding: "28px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
          <div>
            <h2 style={{ margin: 0, color: "white", fontSize: 18, fontWeight: 700 }}>Edit Job Application</h2>
            <p style={{ margin: "4px 0 0", color: "#667788", fontSize: 13 }}>Update the job application details</p>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "#667788", fontSize: 18, cursor: "pointer" }}>✕</button>
        </div>
        <div style={{ height: 1, background: "#1e2a3a", margin: "16px 0 20px" }} />

        {[["Job Title", "title", "text"], ["Company", "company", "text"], ["Location", "location", "text"], ["Job URL (optional)", "url", "text"], ["Salary (optional)", "salary", "text"]].map(([label, key, type]) => (
          <div key={key} style={{ marginBottom: 16 }}>
            <label style={{ display: "block", color: "#ccd0d8", fontSize: 13, fontWeight: 500, marginBottom: 6 }}>
              {label} {!label.includes("optional") && <span style={{ color: "#e05050" }}>*</span>}
            </label>
            <input
              type={type} value={form[key]} onChange={e => set(key, e.target.value)}
              placeholder={label.includes("Salary") ? "$100k – $150k" : ""}
              style={{ width: "100%", background: "#0d1520", border: "1px solid #1e2d40", borderRadius: 8, padding: "10px 14px", color: "#ccd0d8", fontSize: 14, boxSizing: "border-box", outline: "none" }}
            />
          </div>
        ))}

        {[["Resume Used", "resume", RESUMES], ["Status", "status", STATUSES]].map(([label, key, opts]) => (
          <div key={key} style={{ marginBottom: 16 }}>
            <label style={{ display: "block", color: "#ccd0d8", fontSize: 13, fontWeight: 500, marginBottom: 6 }}>{label}</label>
            <select
              value={form[key]} onChange={e => set(key, e.target.value)}
              style={{ width: "100%", background: "#0d1520", border: "1px solid #1e2d40", borderRadius: 8, padding: "10px 14px", color: "#ccd0d8", fontSize: 14, boxSizing: "border-box", outline: "none" }}
            >
              {opts.map(o => <option key={o} value={o}>{o}</option>)}
            </select>
          </div>
        ))}

        <div style={{ marginBottom: 24 }}>
          <label style={{ display: "block", color: "#ccd0d8", fontSize: 13, fontWeight: 500, marginBottom: 6 }}>Job Description (optional)</label>
          <textarea
            value={form.description} onChange={e => set("description", e.target.value)}
            placeholder="Enter the job description..."
            rows={5}
            style={{ width: "100%", background: "#0d1520", border: "1px solid #1e2d40", borderRadius: 8, padding: "10px 14px", color: "#ccd0d8", fontSize: 14, boxSizing: "border-box", resize: "vertical", outline: "none", fontFamily: "inherit" }}
          />
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
            <span style={{ color: "#445566", fontSize: 11 }}>Maximum 5000 characters</span>
            <span style={{ color: "#445566", fontSize: 11 }}>{form.description.length} / 5000</span>
          </div>
        </div>

        <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
          <button onClick={onClose} style={{ background: "none", border: "1px solid #2a3a50", borderRadius: 8, padding: "10px 20px", color: "#aabbcc", fontSize: 14, cursor: "pointer" }}>Cancel</button>
          <button style={{ background: "#2a7ef5", border: "none", borderRadius: 8, padding: "10px 24px", color: "white", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>Save Changes</button>
        </div>
      </div>
    </div>
  );
}

function Dashboard() {
  const [activeTab, setActiveTab] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedApp, setSelectedApp] = useState(null);
  const [showEdit, setShowEdit] = useState(false);
  const [navCollapsed, setNavCollapsed] = useState(false);
  const [activeNav, setActiveNav] = useState("applications");

  const filteredApps = MOCK_APPS.filter(a => {
    const matchSearch = !search || a.title.toLowerCase().includes(search.toLowerCase()) || a.company.toLowerCase().includes(search.toLowerCase());
    return matchSearch;
  });

  return (
    <div style={{ display: "flex", height: "100vh", background: "#070d18", fontFamily: "'Inter', system-ui, sans-serif", color: "#ccd0d8", overflow: "hidden" }}>
      {/* Sidebar */}
      <div style={{ width: navCollapsed ? 64 : 220, background: "#0a1020", borderRight: "1px solid #1a2535", display: "flex", flexDirection: "column", transition: "width 0.2s", flexShrink: 0 }}>
        <div style={{ padding: "16px 12px", borderBottom: "1px solid #1a2535", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, background: "#2a7ef5", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <span style={{ color: "white", fontSize: 12, fontWeight: 700 }}>CA</span>
          </div>
          {!navCollapsed && (
            <div>
              <div style={{ color: "white", fontSize: 13, fontWeight: 700 }}>Career Agents</div>
              <div style={{ color: "#3b9ef7", fontSize: 9, letterSpacing: 1.5 }}>DASHBOARD</div>
            </div>
          )}
          <button onClick={() => setNavCollapsed(c => !c)} style={{ marginLeft: "auto", background: "none", border: "none", color: "#445566", cursor: "pointer", fontSize: 14, flexShrink: 0 }}>
            {navCollapsed ? "▶" : "◀"}
          </button>
        </div>

        {!navCollapsed && (
          <div style={{ padding: "8px 10px 4px", fontSize: 9, letterSpacing: 1.5, color: "#334455" }}>MENU</div>
        )}

        {NAV_ITEMS.map(item => (
          <div
            key={item.key}
            onClick={() => setActiveNav(item.key)}
            style={{
              display: "flex", alignItems: "center", gap: 10, padding: navCollapsed ? "12px" : "10px 14px",
              cursor: "pointer", background: activeNav === item.key ? "#1a3060" : "transparent",
              borderLeft: activeNav === item.key ? "3px solid #3b9ef7" : "3px solid transparent",
              transition: "all 0.15s"
            }}
          >
            <span style={{ fontSize: 16, flexShrink: 0 }}>{item.icon}</span>
            {!navCollapsed && (
              <div>
                <div style={{ color: activeNav === item.key ? "#7eb3f7" : "#ccd0d8", fontSize: 13, fontWeight: 500 }}>{item.label}</div>
                <div style={{ color: "#445566", fontSize: 10 }}>{item.sub}</div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Main */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Top bar */}
        <div style={{ background: "#0a1020", borderBottom: "1px solid #1a2535", padding: "12px 24px", display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 16 }}>
          <span style={{ color: "#667788", cursor: "pointer", fontSize: 16 }}>🌙</span>
          <span style={{ color: "#667788", cursor: "pointer", fontSize: 16, position: "relative" }}>
            🔔
            <span style={{ position: "absolute", top: -4, right: -4, width: 8, height: 8, background: "#e05050", borderRadius: "50%", fontSize: 8, display: "flex", alignItems: "center", justifyContent: "center", color: "white" }}>2</span>
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ textAlign: "right" }}>
              <div style={{ color: "white", fontSize: 13, fontWeight: 500 }}>Josh Barteaux</div>
              <div style={{ color: "#445566", fontSize: 11 }}>Client</div>
            </div>
            <div style={{ width: 34, height: 34, background: "#2a5a9a", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
              <span style={{ color: "white", fontSize: 13, fontWeight: 700 }}>J</span>
              <div style={{ position: "absolute", bottom: 1, right: 1, width: 8, height: 8, background: "#4caf8a", borderRadius: "50%", border: "1.5px solid #0a1020" }} />
            </div>
          </div>
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflow: "auto", padding: "24px" }}>
          <div style={{ background: "#0d1520", border: "1px solid #1a2535", borderRadius: 12, padding: "24px", marginBottom: 20 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 36, height: 36, background: "#0d2240", border: "1px solid #1a3a60", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontSize: 18 }}>💼</span>
                </div>
                <h1 style={{ margin: 0, color: "white", fontSize: 22, fontWeight: 700 }}>My Applications</h1>
              </div>
              <button style={{ background: "#2a7ef5", border: "none", borderRadius: 8, padding: "10px 18px", color: "white", fontSize: 13, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
                ✦ Add Request for Application
              </button>
            </div>
            <p style={{ margin: "0 0 20px", color: "#667788", fontSize: 13 }}>Track and manage all your job applications</p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
              {[
                { label: "Applied", value: 15, icon: "🕐", color: "#3b9ef7" },
                { label: "Interview", value: 0, icon: "📈", color: "#e08840" },
                { label: "Offers", value: 0, icon: "✅", color: "#4caf8a" },
                { label: "Rejected", value: 2, icon: "❌", color: "#e05050" },
              ].map(stat => (
                <div key={stat.label} style={{ background: "#0a1520", border: "1px solid #1a2535", borderRadius: 8, padding: "16px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                    <span style={{ fontSize: 18 }}>{stat.icon}</span>
                  </div>
                  <div style={{ fontSize: 28, fontWeight: 700, color: "white" }}>{stat.value}</div>
                  <div style={{ fontSize: 13, color: "#667788" }}>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>
            <div style={{ flex: 1, background: "#0d1520", border: "1px solid #1a2535", borderRadius: 8, padding: "10px 14px", display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ color: "#445566" }}>🔍</span>
              <input
                value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Search by position, company, or location..."
                style={{ flex: 1, background: "none", border: "none", color: "#ccd0d8", fontSize: 14, outline: "none" }}
              />
            </div>
            <button style={{ background: "#0d1520", border: "1px solid #1a2535", borderRadius: 8, padding: "10px 16px", color: "#ccd0d8", fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
              ⊟ Filters
            </button>
          </div>

          <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginBottom: 16 }}>
            {TABS.map(tab => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                style={{
                  background: activeTab === tab.key ? "#2a7ef5" : "#0d1520",
                  border: `1px solid ${activeTab === tab.key ? "#2a7ef5" : "#1a2535"}`,
                  borderRadius: 20, padding: "5px 12px", color: activeTab === tab.key ? "white" : "#8899aa",
                  fontSize: 12, cursor: "pointer", whiteSpace: "nowrap",
                  display: "flex", alignItems: "center", gap: 4
                }}
              >
                <span>{tab.label}</span>
                <span style={{ opacity: 0.7 }}>({tab.count})</span>
              </button>
            ))}
          </div>

          {filteredApps.map(app => (
            <AppRow key={app.id} app={app} onClick={setSelectedApp} />
          ))}
        </div>
      </div>

      {selectedApp && !showEdit && (
        <DetailModal app={selectedApp} onClose={() => setSelectedApp(null)} onEdit={() => setShowEdit(true)} />
      )}
      {selectedApp && showEdit && (
        <EditModal app={selectedApp} onClose={() => setShowEdit(false)} />
      )}
    </div>
  );
}

export default function App() {
  const [authed, setAuthed] = useState(false);
  if (!authed) return <AuthPage onLogin={() => setAuthed(true)} />;
  return <Dashboard />;
}

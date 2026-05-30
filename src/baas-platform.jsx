import { useState, useEffect, useRef, useCallback } from "react";

// ─── THEME ────────────────────────────────────────────────────────────────────
const G = "#CAFF00";   // acid green
const BG = "#0A0A0A";
const BG2 = "#111111";
const BG3 = "#1A1A1A";
const BORDER = "#2A2A2A";
const MUTED = "#555555";
const TEXT = "#E8E8E8";
const DANGER = "#FF4444";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;700&family=Space+Mono:wght@400;700&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body, #root { background: ${BG}; color: ${TEXT}; font-family: 'JetBrains Mono', monospace; min-height: 100vh; }

  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: ${BG}; }
  ::-webkit-scrollbar-thumb { background: ${BORDER}; }
  ::-webkit-scrollbar-thumb:hover { background: ${G}; }

  ::selection { background: ${G}; color: #000; }

  input, textarea, select {
    background: ${BG3};
    border: 1px solid ${BORDER};
    color: ${TEXT};
    font-family: 'JetBrains Mono', monospace;
    font-size: 12px;
    padding: 8px 12px;
    outline: none;
    transition: border-color 0.15s;
    width: 100%;
    border-radius: 0;
  }
  input:focus, textarea:focus, select:focus { border-color: ${G}; }
  input::placeholder, textarea::placeholder { color: ${MUTED}; }

  button {
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    cursor: pointer;
    text-transform: uppercase;
    letter-spacing: 1px;
    transition: all 0.15s;
    border-radius: 0;
  }

  .btn-primary {
    background: ${G};
    color: #000;
    border: none;
    padding: 10px 20px;
    font-weight: 700;
  }
  .btn-primary:hover { background: #b8e600; transform: translateY(-1px); }
  .btn-primary:active { transform: translateY(0); }
  .btn-primary:disabled { background: ${MUTED}; color: #000; cursor: not-allowed; transform: none; }

  .btn-outline {
    background: transparent;
    color: ${TEXT};
    border: 1px solid ${BORDER};
    padding: 8px 16px;
  }
  .btn-outline:hover { border-color: ${G}; color: ${G}; }

  .btn-danger {
    background: transparent;
    color: ${DANGER};
    border: 1px solid ${DANGER}33;
    padding: 6px 12px;
  }
  .btn-danger:hover { background: ${DANGER}22; }

  .tag {
    display: inline-block;
    padding: 2px 8px;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 1px;
    text-transform: uppercase;
  }
  .tag-green { background: ${G}22; color: ${G}; border: 1px solid ${G}44; }
  .tag-red { background: ${DANGER}22; color: ${DANGER}; border: 1px solid ${DANGER}44; }
  .tag-gray { background: ${BG3}; color: ${MUTED}; border: 1px solid ${BORDER}; }

  .card {
    background: ${BG2};
    border: 1px solid ${BORDER};
    padding: 20px;
  }

  .label {
    font-size: 10px;
    color: ${MUTED};
    text-transform: uppercase;
    letter-spacing: 1.5px;
    margin-bottom: 6px;
    display: block;
  }

  .mono-sm { font-size: 11px; color: ${MUTED}; font-family: 'JetBrains Mono', monospace; }

  .divider { border: none; border-top: 1px solid ${BORDER}; margin: 20px 0; }

  .err-msg { color: ${DANGER}; font-size: 11px; margin-top: 6px; }
  .suc-msg { color: ${G}; font-size: 11px; margin-top: 6px; }

  .blink { animation: blink 1s step-start infinite; }
  @keyframes blink { 50% { opacity: 0; } }

  .slide-in { animation: slideIn 0.2s ease-out; }
  @keyframes slideIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }

  .pulse-dot {
    width: 8px; height: 8px; border-radius: 50%;
    background: ${G};
    display: inline-block;
    animation: pulse 2s ease-in-out infinite;
  }
  @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.3; } }

  .nav-link {
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: ${MUTED};
    cursor: pointer;
    padding: 8px 14px;
    border-bottom: 2px solid transparent;
    transition: all 0.15s;
    white-space: nowrap;
  }
  .nav-link:hover { color: ${TEXT}; }
  .nav-link.active { color: ${G}; border-bottom-color: ${G}; }

  .sidebar-link {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 16px;
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: ${MUTED};
    cursor: pointer;
    transition: all 0.12s;
    border-left: 2px solid transparent;
  }
  .sidebar-link:hover { color: ${TEXT}; background: ${BG3}; }
  .sidebar-link.active { color: ${G}; background: ${G}11; border-left-color: ${G}; }

  .table-wrapper { overflow-x: auto; }
  table { width: 100%; border-collapse: collapse; font-size: 12px; }
  th { text-align: left; font-size: 10px; color: ${MUTED}; text-transform: uppercase; letter-spacing: 1px; padding: 8px 12px; border-bottom: 1px solid ${BORDER}; font-weight: 400; }
  td { padding: 10px 12px; border-bottom: 1px solid ${BORDER}22; vertical-align: top; }
  tr:hover td { background: ${BG3}44; }

  .json-viewer { font-size: 11px; line-height: 1.7; }
  .json-key { color: ${G}; }
  .json-str { color: #ff9966; }
  .json-num { color: #66aaff; }
  .json-bool { color: #ff66aa; }
  .json-null { color: ${MUTED}; }

  .terminal-line {
    font-size: 11px;
    padding: 3px 0;
    border-bottom: 1px solid ${BORDER}11;
    display: flex;
    gap: 12px;
  }
  .log-success { color: ${G}; }
  .log-error { color: ${DANGER}; }
  .log-info { color: #66aaff; }
  .log-warn { color: #ffaa33; }

  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .grid-3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 16px; }
  @media (max-width: 800px) { .grid-2, .grid-3 { grid-template-columns: 1fr; } }

  .copy-btn {
    background: transparent;
    border: 1px solid ${BORDER};
    color: ${MUTED};
    padding: 3px 8px;
    font-size: 10px;
    cursor: pointer;
  }
  .copy-btn:hover { color: ${G}; border-color: ${G}44; }

  .modal-overlay {
    position: fixed; inset: 0;
    background: rgba(0,0,0,0.8);
    z-index: 1000;
    display: flex; align-items: center; justify-content: center;
    animation: fadeIn 0.15s ease;
  }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  .modal {
    background: ${BG2};
    border: 1px solid ${BORDER};
    width: 480px;
    max-width: 95vw;
    padding: 28px;
    animation: slideIn 0.2s ease-out;
  }

  .stat-card {
    background: ${BG2};
    border: 1px solid ${BORDER};
    padding: 16px 20px;
  }
  .stat-val { font-size: 28px; font-weight: 700; color: ${G}; font-family: 'Space Mono', monospace; }
  .stat-label { font-size: 10px; color: ${MUTED}; text-transform: uppercase; letter-spacing: 1px; margin-top: 4px; }

  .api-pill {
    font-size: 9px;
    font-weight: 700;
    padding: 2px 6px;
    letter-spacing: 0.5px;
    text-transform: uppercase;
  }
  .method-get { background: #66aaff22; color: #66aaff; border: 1px solid #66aaff44; }
  .method-post { background: ${G}22; color: ${G}; border: 1px solid ${G}44; }

  .scrollable { overflow-y: auto; max-height: 400px; }
`;

// ─── HELPERS ──────────────────────────────────────────────────────────────────
const API_BASE = "http://localhost:8080";

async function apiFetch(path, opts = {}) {
  const r = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...opts.headers },
    ...opts,
  });
  const json = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(json.message || json.error || `HTTP ${r.status}`);
  return json;
}

function getToken() { return localStorage.getItem("baas_token"); }
function setToken(t) { localStorage.setItem("baas_token", t); }
function clearToken() { localStorage.removeItem("baas_token"); }

function authHeader() { return { Authorization: `Bearer ${getToken()}` }; }

function CopyBtn({ text }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };
  return (
    <button className="copy-btn" onClick={copy}>
      {copied ? "COPIED" : "COPY"}
    </button>
  );
}

function JsonView({ data, indent = 0 }) {
  if (data === null) return <span className="json-null">null</span>;
  if (typeof data === "boolean") return <span className="json-bool">{String(data)}</span>;
  if (typeof data === "number") return <span className="json-num">{data}</span>;
  if (typeof data === "string") return <span className="json-str">"{data}"</span>;
  if (Array.isArray(data)) {
    if (data.length === 0) return <span style={{ color: MUTED }}>[]</span>;
    return (
      <span>
        {"["}
        {data.map((v, i) => (
          <div key={i} style={{ paddingLeft: (indent + 1) * 14 }}>
            <JsonView data={v} indent={indent + 1} />
            {i < data.length - 1 && ","}
          </div>
        ))}
        <div style={{ paddingLeft: indent * 14 }}>{"]"}</div>
      </span>
    );
  }
  const keys = Object.keys(data);
  if (keys.length === 0) return <span style={{ color: MUTED }}>{"{}"}</span>;
  return (
    <span>
      {"{"}
      {keys.map((k, i) => (
        <div key={k} style={{ paddingLeft: (indent + 1) * 14 }}>
          <span className="json-key">"{k}"</span>
          <span style={{ color: MUTED }}>: </span>
          <JsonView data={data[k]} indent={indent + 1} />
          {i < keys.length - 1 && ","}
        </div>
      ))}
      <div style={{ paddingLeft: indent * 14 }}>{"}"}</div>
    </span>
  );
}

function Modal({ title, onClose, children }) {
  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <span style={{ fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1 }}>{title}</span>
          <button onClick={onClose} style={{ background: "none", border: "none", color: MUTED, fontSize: 18, cursor: "pointer", lineHeight: 1 }}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

// ─── AUTH SCREEN ──────────────────────────────────────────────────────────────
function AuthScreen({ onAuth }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [logs, setLogs] = useState([
    { type: "info", text: "BASIS_OS_V1 initializing...", time: "00:00:01" },
    { type: "success", text: "KERNEL LOADED: v1.0.42", time: "00:00:02" },
    { type: "info", text: "AWAITING DEVELOPER CREDENTIALS...", time: "00:00:03" },
  ]);
  const logRef = useRef(null);

  const addLog = (type, text) => {
    const now = new Date();
    const time = `${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")}:${String(now.getSeconds()).padStart(2,"0")}`;
    setLogs(l => [...l, { type, text, time }]);
  };

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [logs]);

  const submit = async () => {
    setErr(""); setLoading(true);
    addLog("info", `ATTEMPTING ${mode.toUpperCase()}...`);
    try {
      if (mode === "signup") {
        await apiFetch("/auth/signup", { method: "POST", body: JSON.stringify(form) });
        addLog("success", "ACCOUNT CREATED. LOGGING IN...");
      }
      const res = await apiFetch("/auth/login", { method: "POST", body: JSON.stringify({ email: form.email, password: form.password }) });
      const token = res?.data?.token || res?.token;
      if (!token) throw new Error("No token in response");
      setToken(token);
      addLog("success", "AUTH_TOKEN ACQUIRED. GRANTING ACCESS...");
      setTimeout(() => onAuth(), 500);
    } catch (e) {
      setErr(e.message);
      addLog("error", `FAILED: ${e.message}`);
    }
    setLoading(false);
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div style={{ width: "100%", maxWidth: 900, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0, border: `1px solid ${BORDER}` }}>
        {/* Left panel */}
        <div style={{ background: BG2, padding: 40, borderRight: `1px solid ${BORDER}` }}>
          <div style={{ marginBottom: 32 }}>
            <div style={{ fontSize: 11, color: MUTED, letterSpacing: 2, textTransform: "uppercase", marginBottom: 8 }}>BASIS_OS_V1</div>
            <div style={{ fontSize: 28, fontWeight: 700, fontFamily: "'Space Mono', monospace", color: G }}>BACKEND_AS</div>
            <div style={{ fontSize: 28, fontWeight: 700, fontFamily: "'Space Mono', monospace", color: TEXT }}>_A_SERVICE</div>
            <div style={{ marginTop: 12, fontSize: 12, color: MUTED, lineHeight: 1.7 }}>Developer console. Real-time database, auth, and edge functions.</div>
          </div>

          <div style={{ display: "flex", gap: 0, marginBottom: 24, border: `1px solid ${BORDER}` }}>
            {["login","signup"].map(m => (
              <button key={m} onClick={() => { setMode(m); setErr(""); }}
                style={{ flex: 1, padding: "10px", fontSize: 11, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase",
                  background: mode === m ? G : "transparent", color: mode === m ? "#000" : MUTED,
                  border: "none", cursor: "pointer", transition: "all 0.15s" }}>
                {m}
              </button>
            ))}
          </div>

          {mode === "signup" && (
            <div style={{ marginBottom: 16 }}>
              <label className="label">Name</label>
              <input placeholder="ENTER_NAME..." value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))} />
            </div>
          )}
          <div style={{ marginBottom: 16 }}>
            <label className="label">Email</label>
            <input type="email" placeholder="DEV@EMAIL.COM" value={form.email} onChange={e => setForm(f => ({...f, email: e.target.value}))} />
          </div>
          <div style={{ marginBottom: 20 }}>
            <label className="label">Password</label>
            <input type="password" placeholder="••••••••" value={form.password} onChange={e => setForm(f => ({...f, password: e.target.value}))}
              onKeyDown={e => e.key === "Enter" && submit()} />
          </div>

          {err && <div className="err-msg" style={{ marginBottom: 12 }}>⚠ {err}</div>}

          <button className="btn-primary" onClick={submit} disabled={loading} style={{ width: "100%" }}>
            {loading ? <span>AUTHENTICATING<span className="blink">_</span></span> : `${mode === "login" ? "LOGIN" : "CREATE_ACCOUNT"} →`}
          </button>
        </div>

        {/* Right panel - terminal */}
        <div style={{ background: BG, padding: 24, display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16, borderBottom: `1px solid ${BORDER}`, paddingBottom: 12 }}>
            <span className="pulse-dot" />
            <span style={{ fontSize: 10, color: MUTED, letterSpacing: 1, textTransform: "uppercase" }}>LIVE_STREAM: AUTH_MODULE</span>
          </div>
          <div ref={logRef} style={{ flex: 1, overflow: "auto", fontFamily: "'JetBrains Mono', monospace" }}>
            {logs.map((l, i) => (
              <div key={i} className="terminal-line">
                <span style={{ color: MUTED, fontSize: 10, minWidth: 60 }}>[{l.time}]</span>
                <span className={l.type === "success" ? "log-success" : l.type === "error" ? "log-error" : "log-info"} style={{ fontSize: 10 }}>
                  [{l.type.toUpperCase()}]
                </span>
                <span style={{ fontSize: 10, color: TEXT }}>{l.text}</span>
              </div>
            ))}
            <div style={{ fontSize: 10, color: G, marginTop: 8 }}>
              &gt;_ <span className="blink">|</span>
            </div>
          </div>
          <div style={{ marginTop: 16, paddingTop: 12, borderTop: `1px solid ${BORDER}` }}>
            <div style={{ fontSize: 10, color: MUTED }}>
              [SYSTEM_READY] ERR:0 STABLE:100% &nbsp;|&nbsp; OS_KERNEL: v1.0.42
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── DASHBOARD ────────────────────────────────────────────────────────────────
function Dashboard({ projects }) {
  const totalProjects = projects.length;
  const stats = [
    { val: totalProjects, label: "ACTIVE_PROJECTS" },
    { val: "99.98%", label: "UPTIME" },
    { val: "12.4K", label: "REQS/SEC" },
    { val: "ERR:0", label: "SYSTEM_STATUS" },
  ];

  return (
    <div className="slide-in">
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
        <span className="pulse-dot" />
        <span style={{ fontSize: 10, color: MUTED, letterSpacing: 1.5, textTransform: "uppercase" }}>
          STATUS: ACTIVE &nbsp;|&nbsp; ROOT_ACCESS_GRANTED &nbsp;|&nbsp; LAST_SYNC: {new Date().toISOString().slice(11,19)} UTC
        </span>
      </div>

      <div className="grid-3" style={{ gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 28 }}>
        {stats.map(s => (
          <div key={s.label} className="stat-card">
            <div className="stat-val">{s.val}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid-2">
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <span style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 1 }}>ACTIVE_INSTANCES</span>
            <span className="tag tag-green">LIVE</span>
          </div>
          {projects.length === 0 ? (
            <div style={{ color: MUTED, fontSize: 12, padding: "20px 0", textAlign: "center" }}>
              NO_PROJECTS_FOUND. Create your first project →
            </div>
          ) : (
            projects.slice(0, 5).map(p => (
              <div key={p.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: `1px solid ${BORDER}22` }}>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700 }}>{p.name}</div>
                  <div style={{ fontSize: 10, color: MUTED }}>ID: {p.id?.slice(0,12)}...</div>
                </div>
                <span className="pulse-dot" style={{ width: 6, height: 6 }} />
              </div>
            ))
          )}
        </div>

        <div className="card">
          <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 1, marginBottom: 16 }}>SYSTEM_METRICS</div>
          {[
            { label: "BACKUP_VAULT", val: "LOCKED", sub: "AES-256-GCM encrypted", ok: true },
            { label: "TRAFFIC_SHAPING", val: "ACTIVE", sub: "Edge routing enabled", ok: true },
            { label: "SEC_LOGS", val: "NOMINAL", sub: "No intrusion detected", ok: true },
          ].map(m => (
            <div key={m.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", padding: "10px 0", borderBottom: `1px solid ${BORDER}22` }}>
              <div>
                <div style={{ fontSize: 11, fontWeight: 700 }}>{m.label}</div>
                <div style={{ fontSize: 10, color: MUTED }}>{m.sub}</div>
              </div>
              <span className={`tag ${m.ok ? "tag-green" : "tag-red"}`}>{m.val}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="card" style={{ marginTop: 16 }}>
        <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 1, marginBottom: 12 }}>QUICK_DOCS</div>
        <div className="grid-2">
          {[
            { method: "POST", path: "/auth/signup", desc: "Register developer account" },
            { method: "POST", path: "/auth/login", desc: "Authenticate, receive JWT" },
            { method: "POST", path: "/projects", desc: "Create new project, get API key" },
            { method: "GET", path: "/api/{projectId}/{collection}", desc: "Fetch documents (dynamic schema)" },
          ].map((e, i) => (
            <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "8px 0", borderBottom: `1px solid ${BORDER}22` }}>
              <span className={`api-pill ${e.method === "GET" ? "method-get" : "method-post"}`}>{e.method}</span>
              <div>
                <div style={{ fontSize: 11, color: G, fontFamily: "'JetBrains Mono', monospace" }}>{e.path}</div>
                <div style={{ fontSize: 10, color: MUTED }}>{e.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── PROJECTS ─────────────────────────────────────────────────────────────────
function Projects({ projects, setProjects, setActiveProject, setPage }) {
  const [showCreate, setShowCreate] = useState(false);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const createProject = async () => {
    if (!name.trim()) return;
    setLoading(true); setErr("");
    try {
      const res = await apiFetch("/projects", { method: "POST", headers: authHeader(), body: JSON.stringify({ name: name.trim() }) });
      const proj = res?.data || res;
      setProjects(p => [...p, proj]);
      setName(""); setShowCreate(false);
    } catch (e) { setErr(e.message); }
    setLoading(false);
  };

  return (
    <div className="slide-in">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <div style={{ fontSize: 18, fontWeight: 700, fontFamily: "'Space Mono', monospace" }}>PROJECTS</div>
          <div style={{ fontSize: 11, color: MUTED, marginTop: 4 }}>{projects.length} active instance{projects.length !== 1 ? "s" : ""}</div>
        </div>
        <button className="btn-primary" onClick={() => setShowCreate(true)}>+ NEW_PROJECT</button>
      </div>

      {projects.length === 0 ? (
        <div className="card" style={{ textAlign: "center", padding: 60 }}>
          <div style={{ fontSize: 40, color: BORDER, marginBottom: 16 }}>◻</div>
          <div style={{ fontSize: 13, color: MUTED, marginBottom: 20 }}>NO_PROJECTS_INITIALIZED</div>
          <button className="btn-primary" onClick={() => setShowCreate(true)}>CREATE_FIRST_PROJECT →</button>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {projects.map(p => (
            <div key={p.id} className="card" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                  <span className="pulse-dot" style={{ width: 6, height: 6 }} />
                  <span style={{ fontSize: 14, fontWeight: 700 }}>{p.name}</span>
                  <span className="tag tag-green">ACTIVE</span>
                </div>
                <div className="grid-2" style={{ gap: 12 }}>
                  <div>
                    <label className="label">PROJECT_ID</label>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <code style={{ fontSize: 11, color: MUTED, wordBreak: "break-all" }}>{p.id}</code>
                      <CopyBtn text={p.id} />
                    </div>
                  </div>
                  <div>
                    <label className="label">API_KEY</label>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <code style={{ fontSize: 11, color: G, wordBreak: "break-all" }}>{p.apiKey || p.api_key || "sk_••••••••"}</code>
                      <CopyBtn text={p.apiKey || p.api_key || ""} />
                    </div>
                  </div>
                </div>
                {p.createdAt && (
                  <div style={{ fontSize: 10, color: MUTED, marginTop: 8 }}>CREATED: {new Date(p.createdAt).toLocaleString()}</div>
                )}
              </div>
              <button className="btn-outline" style={{ marginLeft: 16 }}
                onClick={() => { setActiveProject(p); setPage("database"); }}>
                EXPLORE →
              </button>
            </div>
          ))}
        </div>
      )}

      {showCreate && (
        <Modal title="CREATE_NEW_PROJECT" onClose={() => { setShowCreate(false); setErr(""); setName(""); }}>
          <div style={{ marginBottom: 16 }}>
            <label className="label">Project Name</label>
            <input placeholder="MY_AWESOME_APP" value={name} onChange={e => setName(e.target.value)}
              onKeyDown={e => e.key === "Enter" && createProject()} autoFocus />
          </div>
          {err && <div className="err-msg" style={{ marginBottom: 12 }}>⚠ {err}</div>}
          <div style={{ display: "flex", gap: 10 }}>
            <button className="btn-primary" onClick={createProject} disabled={loading} style={{ flex: 1 }}>
              {loading ? <span>CREATING<span className="blink">_</span></span> : "INITIALIZE_PROJECT →"}
            </button>
            <button className="btn-outline" onClick={() => setShowCreate(false)}>CANCEL</button>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ─── DATABASE EXPLORER ────────────────────────────────────────────────────────
function Database({ projects }) {
  const [selProject, setSelProject] = useState(projects[0] || null);
  const [collection, setCollection] = useState("");
  const [docs, setDocs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [selDoc, setSelDoc] = useState(null);
  const [insertJson, setInsertJson] = useState('{\n  "key": "value"\n}');
  const [showInsert, setShowInsert] = useState(false);
  const [inserting, setInserting] = useState(false);
  const [insertErr, setInsertErr] = useState("");
  const [collections, setCollections] = useState([]);
  const [newCol, setNewCol] = useState("");

  const apiKey = selProject?.apiKey || selProject?.api_key || "";
  const projectId = selProject?.id || "";

  const fetchDocs = useCallback(async (col = collection) => {
    if (!col || !projectId || !apiKey) return;
    setLoading(true); setErr(""); setSelDoc(null);
    try {
      const res = await apiFetch(`/api/${projectId}/${col}`, { headers: { "x-api-key": apiKey } });
      const arr = Array.isArray(res) ? res : res?.data || [];
      setDocs(arr);
    } catch (e) { setErr(e.message); setDocs([]); }
    setLoading(false);
  }, [collection, projectId, apiKey]);

  const openCollection = (col) => {
    setCollection(col);
    fetchDocs(col);
  };

  const addCollection = () => {
    if (newCol.trim() && !collections.includes(newCol.trim())) {
      const c = newCol.trim();
      setCollections(cols => [...cols, c]);
      setNewCol("");
      openCollection(c);
    }
  };

  const insertDoc = async () => {
    setInserting(true); setInsertErr("");
    try {
      const data = JSON.parse(insertJson);
      await apiFetch(`/api/${projectId}/${collection}`, {
        method: "POST",
        headers: { "x-api-key": apiKey },
        body: JSON.stringify(data),
      });
      setShowInsert(false);
      setInsertJson('{\n  "key": "value"\n}');
      fetchDocs();
    } catch (e) { setInsertErr(e.message || "Invalid JSON"); }
    setInserting(false);
  };

  return (
    <div className="slide-in">
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 18, fontWeight: 700, fontFamily: "'Space Mono', monospace", marginBottom: 12 }}>DB_EXPLORER</div>
        {projects.length > 0 && (
          <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
            <label className="label" style={{ marginBottom: 0 }}>PROJECT:</label>
            <select value={selProject?.id || ""} onChange={e => {
              const p = projects.find(x => x.id === e.target.value);
              setSelProject(p || null);
              setDocs([]); setCollection(""); setSelDoc(null);
            }} style={{ width: "auto", padding: "6px 12px" }}>
              <option value="">SELECT_PROJECT...</option>
              {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
            {selProject && (
              <span style={{ fontSize: 10, color: MUTED }}>
                KEY: <code style={{ color: G }}>{apiKey.slice(0, 12)}...</code>
              </span>
            )}
          </div>
        )}
      </div>

      {!selProject ? (
        <div className="card" style={{ textAlign: "center", padding: 60 }}>
          <div style={{ color: MUTED, fontSize: 13 }}>SELECT_A_PROJECT_TO_BEGIN</div>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: 0, border: `1px solid ${BORDER}` }}>
          {/* Collections sidebar */}
          <div style={{ borderRight: `1px solid ${BORDER}`, background: BG2 }}>
            <div style={{ padding: "12px 16px", borderBottom: `1px solid ${BORDER}`, fontSize: 10, color: MUTED, letterSpacing: 1, textTransform: "uppercase" }}>
              COLLECTIONS
            </div>
            <div style={{ padding: 8 }}>
              <div style={{ display: "flex", gap: 6, marginBottom: 8 }}>
                <input placeholder="new_collection" value={newCol} onChange={e => setNewCol(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && addCollection()} style={{ fontSize: 10, padding: "5px 8px" }} />
                <button className="btn-primary" onClick={addCollection} style={{ padding: "5px 10px", fontSize: 10 }}>+</button>
              </div>
              {collections.map(c => (
                <div key={c} className={`sidebar-link ${collection === c ? "active" : ""}`} style={{ padding: "8px 10px", fontSize: 10 }}
                  onClick={() => openCollection(c)}>
                  ▶ {c}
                </div>
              ))}
              {collections.length === 0 && (
                <div style={{ fontSize: 10, color: MUTED, padding: "8px 10px" }}>No collections yet</div>
              )}
            </div>
          </div>

          {/* Main area */}
          <div style={{ minHeight: 500 }}>
            {!collection ? (
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", padding: 40 }}>
                <div style={{ textAlign: "center", color: MUTED, fontSize: 12 }}>
                  ADD A COLLECTION NAME AND PRESS ENTER
                </div>
              </div>
            ) : (
              <div>
                {/* Toolbar */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 16px", borderBottom: `1px solid ${BORDER}`, background: BG2 }}>
                  <div>
                    <span style={{ fontSize: 11, color: MUTED }}>QUERY: </span>
                    <code style={{ fontSize: 11, color: G }}>SELECT * FROM {collection} WHERE status = 'active'</code>
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button className="btn-outline" onClick={() => fetchDocs()} style={{ fontSize: 10, padding: "5px 10px" }}>↺ REFRESH</button>
                    <button className="btn-primary" onClick={() => setShowInsert(true)} style={{ fontSize: 10, padding: "5px 12px" }}>+ INSERT</button>
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: selDoc ? "1fr 320px" : "1fr", gap: 0 }}>
                  {/* Table */}
                  <div>
                    {loading ? (
                      <div style={{ padding: 40, textAlign: "center", color: MUTED, fontSize: 12 }}>
                        FETCHING_DOCUMENTS<span className="blink">_</span>
                      </div>
                    ) : err ? (
                      <div style={{ padding: 20, color: DANGER, fontSize: 12 }}>⚠ {err}</div>
                    ) : docs.length === 0 ? (
                      <div style={{ padding: 40, textAlign: "center", color: MUTED, fontSize: 12 }}>
                        NO_DOCUMENTS_FOUND. Insert your first document →
                      </div>
                    ) : (
                      <div className="table-wrapper scrollable">
                        <table>
                          <thead>
                            <tr>
                              <th>DOC_ID</th>
                              <th>COLLECTION</th>
                              {docs[0]?.data && Object.keys(docs[0].data).slice(0, 4).map(k => <th key={k}>{k.toUpperCase()}</th>)}
                              <th>ACTIONS</th>
                            </tr>
                          </thead>
                          <tbody>
                            {docs.map(doc => (
                              <tr key={doc.id} style={{ cursor: "pointer" }} onClick={() => setSelDoc(doc)}>
                                <td><code style={{ fontSize: 10, color: MUTED }}>{doc.id?.slice(0, 14)}...</code></td>
                                <td><span className="tag tag-gray">{doc.collectionName || collection}</span></td>
                                {doc.data && Object.entries(doc.data).slice(0, 4).map(([k, v]) => (
                                  <td key={k} style={{ maxWidth: 120, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontSize: 11 }}>
                                    {typeof v === "object" ? "[object]" : String(v)}
                                  </td>
                                ))}
                                <td><button className="btn-outline" style={{ fontSize: 9, padding: "3px 8px" }} onClick={e => { e.stopPropagation(); setSelDoc(doc); }}>VIEW</button></td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>

                  {/* Entry viewer */}
                  {selDoc && (
                    <div style={{ borderLeft: `1px solid ${BORDER}`, background: BG2, padding: 16 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                        <span style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: 1 }}>RAW_ENTRY</span>
                        <button onClick={() => setSelDoc(null)} style={{ background: "none", border: "none", color: MUTED, cursor: "pointer" }}>✕</button>
                      </div>
                      <div style={{ fontSize: 10, color: MUTED, marginBottom: 10 }}>
                        ENTRY: <code style={{ color: G }}>{selDoc.id?.slice(0, 14)}...E2</code>
                      </div>
                      <div className="json-viewer scrollable">
                        <JsonView data={selDoc} />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {showInsert && (
        <Modal title={`INSERT_DOCUMENT → ${collection}`} onClose={() => { setShowInsert(false); setInsertErr(""); }}>
          <div style={{ marginBottom: 8 }}>
            <label className="label">JSON Document (arbitrary schema)</label>
            <textarea value={insertJson} onChange={e => setInsertJson(e.target.value)}
              style={{ height: 180, resize: "vertical", fontFamily: "'JetBrains Mono', monospace", lineHeight: 1.6 }} />
          </div>
          {insertErr && <div className="err-msg" style={{ marginBottom: 10 }}>⚠ {insertErr}</div>}
          <div style={{ display: "flex", gap: 10 }}>
            <button className="btn-primary" onClick={insertDoc} disabled={inserting} style={{ flex: 1 }}>
              {inserting ? <span>INSERTING<span className="blink">_</span></span> : "PUSH_DOCUMENT →"}
            </button>
            <button className="btn-outline" onClick={() => setShowInsert(false)}>CANCEL</button>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ─── AUTH USERS ───────────────────────────────────────────────────────────────
function AuthUsers({ projects }) {
  const [selProject, setSelProject] = useState(projects[0] || null);
  const [mode, setMode] = useState("signup");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [err, setErr] = useState("");

  const apiKey = selProject?.apiKey || selProject?.api_key || "";

  const submit = async () => {
    setLoading(true); setErr(""); setResult(null);
    try {
      const endpoint = mode === "signup" ? "/sdk/auth/signup" : "/sdk/auth/login";
      const body = mode === "signup" ? form : { email: form.email, password: form.password };
      const res = await apiFetch(endpoint, { method: "POST", headers: { "x-api-key": apiKey }, body: JSON.stringify(body) });
      setResult(res);
    } catch (e) { setErr(e.message); }
    setLoading(false);
  };

  return (
    <div className="slide-in">
      <div style={{ fontSize: 18, fontWeight: 700, fontFamily: "'Space Mono', monospace", marginBottom: 8 }}>APP_USER_AUTH</div>
      <div style={{ fontSize: 12, color: MUTED, marginBottom: 24 }}>Manage end-user authentication for your client applications via SDK APIs</div>

      {projects.length > 0 && (
        <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 24, flexWrap: "wrap" }}>
          <label className="label" style={{ marginBottom: 0 }}>PROJECT:</label>
          <select value={selProject?.id || ""} onChange={e => setSelProject(projects.find(x => x.id === e.target.value) || null)}
            style={{ width: "auto", padding: "6px 12px" }}>
            <option value="">SELECT_PROJECT...</option>
            {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
          {selProject && <span style={{ fontSize: 10, color: MUTED }}>KEY: <code style={{ color: G }}>{apiKey.slice(0,12)}...</code></span>}
        </div>
      )}

      <div className="grid-2">
        <div className="card">
          <div style={{ display: "flex", gap: 0, marginBottom: 20, border: `1px solid ${BORDER}` }}>
            {["signup","login"].map(m => (
              <button key={m} onClick={() => { setMode(m); setResult(null); setErr(""); }}
                style={{ flex: 1, padding: "8px", fontSize: 10, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase",
                  background: mode === m ? G : "transparent", color: mode === m ? "#000" : MUTED,
                  border: "none", cursor: "pointer", transition: "all 0.15s" }}>
                SDK_{m.toUpperCase()}
              </button>
            ))}
          </div>

          {mode === "signup" && (
            <div style={{ marginBottom: 12 }}>
              <label className="label">Name</label>
              <input placeholder="APP_USER_NAME" value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))} />
            </div>
          )}
          <div style={{ marginBottom: 12 }}>
            <label className="label">Email</label>
            <input type="email" placeholder="user@app.com" value={form.email} onChange={e => setForm(f => ({...f, email: e.target.value}))} />
          </div>
          <div style={{ marginBottom: 20 }}>
            <label className="label">Password</label>
            <input type="password" placeholder="••••••••" value={form.password} onChange={e => setForm(f => ({...f, password: e.target.value}))} />
          </div>
          {err && <div className="err-msg" style={{ marginBottom: 10 }}>⚠ {err}</div>}
          <button className="btn-primary" onClick={submit} disabled={loading || !selProject} style={{ width: "100%" }}>
            {loading ? <span>PROCESSING<span className="blink">_</span></span> : `EXECUTE_${mode.toUpperCase()} →`}
          </button>
        </div>

        <div className="card">
          <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 1, marginBottom: 16 }}>API_REQUEST_PREVIEW</div>
          <div style={{ background: BG, padding: 16, fontSize: 11, lineHeight: 1.8 }}>
            <div style={{ color: MUTED }}>POST <span style={{ color: G }}>/sdk/auth/{mode}</span></div>
            <div style={{ color: MUTED }}>x-api-key: <span style={{ color: "#ff9966" }}>{apiKey.slice(0, 16) || "YOUR_API_KEY"}...</span></div>
            <hr className="divider" />
            <div className="json-viewer">
              <JsonView data={mode === "signup" ? form : { email: form.email, password: form.password }} />
            </div>
          </div>

          {result && (
            <div style={{ marginTop: 16 }}>
              <div style={{ fontSize: 11, color: G, textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>✓ RESPONSE</div>
              <div style={{ background: BG, padding: 16 }} className="json-viewer scrollable">
                <JsonView data={result} />
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="card" style={{ marginTop: 16 }}>
        <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 1, marginBottom: 12 }}>SDK_AUTH_ENDPOINTS</div>
        {[
          { method: "POST", path: "/sdk/auth/signup", header: "x-api-key: PROJECT_API_KEY", body: '{ "name": "...", "email": "...", "password": "..." }', desc: "Register an app user" },
          { method: "POST", path: "/sdk/auth/login", header: "x-api-key: PROJECT_API_KEY", body: '{ "email": "...", "password": "..." }', desc: "Login and get JWT token" },
        ].map((e, i) => (
          <div key={i} style={{ padding: "12px 0", borderBottom: `1px solid ${BORDER}22` }}>
            <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 6 }}>
              <span className={`api-pill ${e.method === "GET" ? "method-get" : "method-post"}`}>{e.method}</span>
              <code style={{ fontSize: 12, color: G }}>{e.path}</code>
              <span style={{ fontSize: 11, color: MUTED }}>— {e.desc}</span>
            </div>
            <div style={{ fontSize: 10, color: MUTED, paddingLeft: 6 }}>Header: <code>{e.header}</code></div>
            <div style={{ fontSize: 10, color: MUTED, paddingLeft: 6 }}>Body: <code>{e.body}</code></div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── LOGS ─────────────────────────────────────────────────────────────────────
function Logs() {
  const [logs] = useState([
    { time: "14:02:01", type: "success", text: "INITIALIZING RUNTIME_ENVIRONMENT..." },
    { time: "14:02:02", type: "success", text: "CONNECTING TO EDGE_NODES [US-EAST-1, US-WEST-2]" },
    { time: "14:02:05", type: "info", text: "PULLING CONTAINER IMAGE: basis-core:v1.2.4" },
    { time: "14:02:10", type: "info", text: "EXTRACTING LAYERS..." },
    { time: "14:02:15", type: "success", text: "IMAGE VERIFIED: SHA256:8f43a..." },
    { time: "14:02:18", type: "success", text: "INJECTING SECRETS FROM VAULT" },
    { time: "14:02:22", type: "warn", text: "LATENCY DETECTED ON DB_TUNNEL: 45ms (EXPECTED < 20ms)" },
    { time: "14:02:25", type: "success", text: "LOAD_BALANCER RE-ROUTING COMPLETED" },
    { time: "14:02:30", type: "info", text: "STARTING PROCESS: basis_agent -- port 8080" },
    { time: "14:02:32", type: "error", text: "PORT 8080 ALREADY IN USE. RETRYING..." },
    { time: "14:02:35", type: "success", text: "KILLING ORPHANED PROCESS [PID: 8842]" },
    { time: "14:02:40", type: "success", text: "PROCESS basis_agent IS NOW RUNNING" },
    { time: "14:02:45", type: "success", text: "HEALTH_CHECK PASSED: HTTP 200 OK" },
    { time: "14:03:01", type: "success", text: ">_ READY_FOR_TRAFFIC" },
  ]);

  const typeClass = t => t === "success" ? "log-success" : t === "error" ? "log-error" : t === "warn" ? "log-warn" : "log-info";

  return (
    <div className="slide-in">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <div style={{ fontSize: 18, fontWeight: 700, fontFamily: "'Space Mono', monospace" }}>EDGE_LOGS</div>
          <div style={{ fontSize: 11, color: MUTED, marginTop: 4 }}>LIVE_STREAM: DEPLOYMENT_ID_V284</div>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <span className="pulse-dot" />
          <span className="tag tag-green">LIVE</span>
          <span style={{ fontSize: 10, color: MUTED }}>BUILD_STABLE: 100%</span>
        </div>
      </div>

      <div className="grid-2">
        <div className="card" style={{ padding: 0, overflow: "hidden" }}>
          <div style={{ padding: "10px 16px", borderBottom: `1px solid ${BORDER}`, background: BG2, fontSize: 10, color: MUTED, textTransform: "uppercase", letterSpacing: 1 }}>
            DEPLOYMENT_LOG
          </div>
          <div style={{ background: BG, padding: 16, maxHeight: 450, overflow: "auto" }}>
            {logs.map((l, i) => (
              <div key={i} className="terminal-line" style={{ alignItems: "flex-start" }}>
                <span style={{ color: MUTED, fontSize: 10, minWidth: 70 }}>[{l.time}]</span>
                <span className={typeClass(l.type)} style={{ fontSize: 10, minWidth: 70 }}>[{l.type.toUpperCase()}]</span>
                <span style={{ fontSize: 10, color: TEXT }}>{l.text}</span>
              </div>
            ))}
            <div style={{ fontSize: 10, color: G, marginTop: 8 }}>&gt;_ EXECUTE_COMMAND<span className="blink">_</span></div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div className="card" style={{ padding: 16 }}>
            <div style={{ fontSize: 10, color: MUTED, textTransform: "uppercase", letterSpacing: 1, marginBottom: 12 }}>CLUSTER_TOPOLOGY</div>
            <pre style={{ fontSize: 11, color: MUTED, lineHeight: 1.8, fontFamily: "'JetBrains Mono', monospace" }}>{`+------------------+
|    [CORE_LB]     |
+------------------+
       |
  +----+----+
  |         |
+----+   +----+
|N_01|   |N_02|
+----+   +----+
  |         |
  +---------+
       |
  +----+----+
  | [DB_MESH]|
  +----------+`}</pre>
          </div>

          <div className="grid-2" style={{ gap: 12 }}>
            {[
              { label: "UPTIME", val: "99.98%" },
              { label: "MEMORY", val: "4.2 GB" },
              { label: "REQUESTS", val: "12.4k/s" },
              { label: "NODES", val: "08/12" },
            ].map(s => (
              <div key={s.label} className="stat-card" style={{ padding: "12px 16px" }}>
                <div style={{ fontSize: 18, fontWeight: 700, color: G, fontFamily: "'Space Mono', monospace" }}>{s.val}</div>
                <div style={{ fontSize: 9, color: MUTED, textTransform: "uppercase", letterSpacing: 1 }}>{s.label}</div>
              </div>
            ))}
          </div>

          <div className="card" style={{ padding: 16 }}>
            <div style={{ fontSize: 10, color: MUTED, textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 }}>ACTIVE_SESSIONS</div>
            {[
              { id: "SESSION_882", status: "ACTIVE" },
              { id: "SESSION_421", status: "ACTIVE" },
              { id: "SESSION_019", status: "IDLE" },
            ].map(s => (
              <div key={s.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 0", borderBottom: `1px solid ${BORDER}22` }}>
                <code style={{ fontSize: 11 }}>{s.id}</code>
                <span className={`tag ${s.status === "ACTIVE" ? "tag-green" : "tag-gray"}`}>{s.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── STORAGE ──────────────────────────────────────────────────────────────────
function Storage({ projects }) {
  return (
    <div className="slide-in">
      <div style={{ fontSize: 18, fontWeight: 700, fontFamily: "'Space Mono', monospace", marginBottom: 8 }}>STORAGE</div>
      <div style={{ fontSize: 12, color: MUTED, marginBottom: 24 }}>Backup vault and volume management</div>
      <div className="grid-2" style={{ gap: 16 }}>
        {[
          { label: "BACKUP_VAULT", status: "LOCKED", detail: "Last snapshot 4h ago. All volumes encrypted with AES-256-GCM.", icon: "◻" },
          { label: "STORAGE_QUOTA", status: "50%", detail: "Quota: [##########----------] 50%", icon: "▦" },
          { label: "REPLICATION", status: "ACTIVE", detail: "3x replica across US-EAST-1, EU-WEST-2, AP-SOUTH-1", icon: "⊞" },
          { label: "RETENTION", status: "30D", detail: "Automatic cleanup after 30 days. Snapshots retained indefinitely.", icon: "⊟" },
        ].map(s => (
          <div key={s.label} className="card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
              <span style={{ fontSize: 24, color: MUTED }}>{s.icon}</span>
              <span className="tag tag-green">{s.status}</span>
            </div>
            <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 6 }}>{s.label}</div>
            <div style={{ fontSize: 12, color: MUTED, lineHeight: 1.6 }}>{s.detail}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── MAIN APP ──────────────────────────────────────────────────────────────────
export default function App() {
  const [authed, setAuthed] = useState(!!getToken());
  const [page, setPage] = useState("dashboard");
  const [projects, setProjects] = useState([]);
  const [activeProject, setActiveProject] = useState(null);
  const [loadingProjects, setLoadingProjects] = useState(false);

  const logout = () => { clearToken(); setAuthed(false); setProjects([]); setPage("dashboard"); };

  const fetchProjects = useCallback(async () => {
    if (!getToken()) return;
    setLoadingProjects(true);
    try {
      const res = await apiFetch("/projects", { headers: authHeader() });
      setProjects(Array.isArray(res) ? res : res?.data || []);
    } catch { }
    setLoadingProjects(false);
  }, []);

  useEffect(() => { if (authed) fetchProjects(); }, [authed, fetchProjects]);

  if (!authed) return (
    <>
      <style>{css}</style>
      <AuthScreen onAuth={() => { setAuthed(true); }} />
    </>
  );

  const navItems = [
    { id: "dashboard", label: "DASHBOARD" },
    { id: "projects", label: "INSTANCES" },
    { id: "database", label: "DATABASE" },
    { id: "auth", label: "AUTH_USERS" },
    { id: "storage", label: "STORAGE" },
    { id: "logs", label: "LOGS" },
  ];

  const renderPage = () => {
    if (page === "dashboard") return <Dashboard projects={projects} />;
    if (page === "projects") return <Projects projects={projects} setProjects={setProjects} setActiveProject={setActiveProject} setPage={setPage} />;
    if (page === "database") return <Database projects={projects} activeProject={activeProject} />;
    if (page === "auth") return <AuthUsers projects={projects} />;
    if (page === "storage") return <Storage projects={projects} />;
    if (page === "logs") return <Logs />;
    return null;
  };

  return (
    <>
      <style>{css}</style>
      <div style={{ minHeight: "100vh", background: BG }}>
        {/* Top nav */}
        <div style={{ background: BG2, borderBottom: `1px solid ${BORDER}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 24px", position: "sticky", top: 0, zIndex: 100 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontWeight: 700, fontSize: 14, color: G, whiteSpace: "nowrap", padding: "14px 0" }}>
              BASIS_OS_V1
            </div>
            <div style={{ display: "flex" }}>
              {navItems.map(n => (
                <div key={n.id} className={`nav-link ${page === n.id ? "active" : ""}`} onClick={() => setPage(n.id)}>
                  {n.label}
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            {loadingProjects && <span style={{ fontSize: 10, color: MUTED }}>SYNCING<span className="blink">_</span></span>}
            <button className="btn-outline" onClick={fetchProjects} style={{ fontSize: 9, padding: "5px 10px" }}>↺</button>
            <button className="btn-danger" onClick={logout} style={{ fontSize: 9, padding: "5px 12px" }}>LOGOUT</button>
          </div>
        </div>

        {/* Status bar */}
        <div style={{ background: BG, borderBottom: `1px solid ${BORDER}22`, padding: "6px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: 10, color: G, fontFamily: "'JetBrains Mono', monospace" }}>
            [SYSTEM_READY] ERR:0 STABLE:100%
            <span style={{ color: MUTED, marginLeft: 16 }}>DOCUMENTATION</span>
            <span style={{ color: MUTED, marginLeft: 16 }}>API_REFERENCE</span>
            <span style={{ color: MUTED, marginLeft: 16 }}>STATUS_PAGE</span>
          </div>
          <div style={{ fontSize: 10, color: MUTED }}>
            OS_KERNEL: v1.0.42 <span className="pulse-dot" style={{ width: 5, height: 5, marginLeft: 4 }} />
          </div>
        </div>

        {/* Main content */}
        <div style={{ padding: "32px 28px", maxWidth: 1200, margin: "0 auto" }}>
          {renderPage()}
        </div>

        {/* Bottom status */}
        <div style={{ borderTop: `1px solid ${BORDER}`, padding: "10px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", background: BG2 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 28, height: 28, background: G, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: "#000" }}>
              R
            </div>
            <div>
              <div style={{ fontSize: 11, fontWeight: 700 }}>ROOT_USER</div>
              <div style={{ fontSize: 10, color: MUTED }}>CONNECTED: US-EAST-1</div>
            </div>
          </div>
          <div>
            <span className="tag tag-green">SYSTEM_STABLE</span>
          </div>
          <button className="btn-primary" style={{ fontSize: 10 }} onClick={() => setPage("projects")}>
            NEW_DEPLOY
          </button>
        </div>
      </div>
    </>
  );
}

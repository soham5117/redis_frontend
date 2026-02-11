const FLOW_STEPS = [
  { icon: "🖥️",  label: "React\nFrontend"   },
  { icon: "🔐",  label: "Login\nRequest"    },
  { icon: "⚙️",  label: "Spring Boot\nAPI"  },
  { icon: "🔑",  label: "Session\nCreated"  },
  { icon: "🗄️",  label: "Redis\nStored"     },
  { icon: "✅",  label: "Protected\nRoutes" },
];

const FLOW_INFO = [
  {
    icon: "🍪",
    title: "Cookie-Based",
    desc:  "After login, the server creates a unique session ID, stores it in Redis, and sends it to the browser as a cookie for future authenticated requests.",
  },
  {
    icon: "⚡",
    title: "Redis Speed",
    desc:  "Sub-millisecond session lookups from in-memory store — far faster than DB queries.",
  },
  {
    icon: "🔒",
    title: "Stateless Frontend",
    desc:  "React holds no auth state — all identity lives inside the server-side session.",
  },
];

const SessionFlowDiagram = ({ isLoggedIn }) => (
  <div className="card card--full">
    <div className="card__header">
      <div className="card__icon card__icon--purple">🔄</div>
      <div>
        <div className="card__title">Session Lifecycle — How It Works</div>
        <div className="card__subtitle">
          Sessions are stored in Redis. Spring Boot reads the cookie on each request to authenticate you.
        </div>
      </div>
    </div>

    <div className="flow-steps">
      {FLOW_STEPS.map((step, i) => (
        <div key={step.label} style={{ display: "contents" }}>
          <div className="flow-step">
            <div className={`flow-node ${isLoggedIn ? "flow-node--active" : "flow-node--dim"}`}>
              {step.icon}
            </div>
            <div className="flow-node-label">{step.label}</div>
          </div>
          {i < FLOW_STEPS.length - 1 && (
            <div
              className="flow-arrow"
              style={{ opacity: isLoggedIn ? 1 : 0.25 }}
            />
          )}
        </div>
      ))}
    </div>

    <div className="flow-info-grid">
      {FLOW_INFO.map(({ icon, title, desc }) => (
        <div className="flow-info-item" key={title}>
          <div className="flow-info-item__icon">{icon}</div>
          <div className="flow-info-item__title">{title}</div>
          <div className="flow-info-item__desc">{desc}</div>
        </div>
      ))}
    </div>
  </div>
);

export default SessionFlowDiagram;

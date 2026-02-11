const TECH_PILLS = [
  { label: "Spring Boot 3", cls: "tech-pill--spring" },
  { label: "Redis",         cls: "tech-pill--redis"  },
  { label: "React 18",      cls: "tech-pill--react"  },
  { label: "Session Auth",  cls: "tech-pill--session" },
];

const Hero = () => (
  <div className="hero">
    <div className="hero__tag">🚀 Full Stack Project</div>

    <h1 className="hero__title">
      <span className="c-green">Redis-Backed</span> Session<br />
      <span className="c-purple">Management</span> Demo
    </h1>

    <p className="hero__sub">
      A hands-on demo of HTTP session management using Spring Boot, Redis, and
      React. Login to create a session — then hit protected endpoints to see
      session-based auth in action.
    </p>

    <div className="tech-stack">
      {TECH_PILLS.map(({ label, cls }) => (
        <span key={label} className={`tech-pill ${cls}`}>{label}</span>
      ))}
    </div>
  </div>
);

export default Hero;

const SessionBadge = ({ isLoggedIn, email }) => (
  <div className={`session-badge session-badge--${isLoggedIn ? "active" : "inactive"}`}>
    <div className={`session-badge__dot session-badge__dot--${isLoggedIn ? "active" : "inactive"}`} />
    {isLoggedIn ? `Session Active${email ? ` — ${email}` : ""}` : "No Active Session"}
  </div>
);

export default SessionBadge;

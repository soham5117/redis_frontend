import { useState } from "react";
import { loginApi, logoutApi } from "../../api/api";
import Spinner from "../common/Spinner";
import ResponseLog from "../common/ResponseLog";
import Alert from "../common/Alert";

const LoginCard = ({ isLoggedIn, onLoginSuccess, onLogoutSuccess }) => {
  const [form, setForm]     = useState({ email: "admin@demo.com", password: "admin123" });
  const [loading, setLoading] = useState(false);
  const [result, setResult]   = useState(null);

  const handleLogin = async () => {
    setLoading(true);
    try {
      const data = await loginApi(form);
      setResult({ ok: true, data });
      onLoginSuccess();
    } catch (e) {
      setResult({ ok: false, data: e.message });
    }
    setLoading(false);
  };

  const handleLogout = async () => {
    setLoading(true);
    try {
      const data = await logoutApi();
      setResult({ ok: true, data });
      onLogoutSuccess();
    } catch (e) {
      setResult({ ok: false, data: e.message });
    }
    setLoading(false);
  };

  return (
    <div className="card">
      <div className="card__header">
        <div className="card__icon card__icon--green">🔐</div>
        <div>
          <div className="card__title">Login</div>
          <div className="card__subtitle">POST /user/login</div>
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">Email</label>
        <input
          className="form-input"
          value={form.email}
          onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
          placeholder="admin@demo.com"
        />
      </div>

      <div className="form-group">
        <label className="form-label">Password</label>
        <input
          type="password"
          className="form-input"
          value={form.password}
          onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
          placeholder="••••••••"
        />
      </div>

      {!isLoggedIn ? (
        <button className="btn btn--primary" onClick={handleLogin} disabled={loading}>
          {loading ? <Spinner /> : "🔑"} Login & Start Session
        </button>
      ) : (
        <button className="btn btn--danger" onClick={handleLogout} disabled={loading}>
          {loading ? <Spinner light /> : "🚪"} Logout & Destroy Session
        </button>
      )}

      {isLoggedIn && (
        <Alert type="info">
          ✓ Session cookie set. Redis is storing your session data server-side.
        </Alert>
      )}

      {!isLoggedIn && result?.ok === false && (
        <Alert type="error">✗ {result.data}</Alert>
      )}

      <ResponseLog result={result} />
    </div>
  );
};

export default LoginCard;

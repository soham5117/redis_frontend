import { useState } from "react";
import { getMeApi } from "../../api/api";
import Spinner from "../common/Spinner";
import ResponseLog from "../common/ResponseLog";
import Alert from "../common/Alert";

const SessionInfoCard = ({ isLoggedIn }) => {
  const [loading, setLoading] = useState(false);
  const [result, setResult]   = useState(null);

  const handleFetch = async () => {
    setLoading(true);
    try {
      const data = await getMeApi();
      setResult({ ok: true, data });
    } catch (e) {
      setResult({ ok: false, data: e.message });
    }
    setLoading(false);
  };

  return (
    <div className="card">
      <div className="card__header">
        <div className="card__icon card__icon--purple">👤</div>
        <div>
          <div className="card__title">Session Info</div>
          <div className="card__subtitle">GET /user/me</div>
        </div>
      </div>

      <button className="btn btn--purple" onClick={handleFetch} disabled={loading}>
        {loading ? <Spinner light /> : "🔍"} Fetch Session Data
      </button>

      {!isLoggedIn && (
        <Alert type="warn">
          ⚠ You must login first. Calling this without a session returns <code>Unauthorized</code>.
        </Alert>
      )}

      {result?.ok && (
        <div className="profile-display">
          <div className="profile-row">
            <span className="profile-row__key">Email</span>
            <span className="profile-row__val">{result.data.email}</span>
          </div>
          <div className="profile-row">
            <span className="profile-row__key">Role</span>
            <span className="role-badge">{result.data.role}</span>
          </div>
        </div>
      )}

      <ResponseLog result={result} />
    </div>
  );
};

export default SessionInfoCard;

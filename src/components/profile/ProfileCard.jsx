import { useState } from "react";
import { getProfileApi } from "../../api/api";
import Spinner from "../common/Spinner";
import ResponseLog from "../common/ResponseLog";
import Alert from "../common/Alert";

const HIDDEN_FIELDS = ["password"];

const ProfileCard = ({ isLoggedIn }) => {
  const [loading, setLoading] = useState(false);
  const [result, setResult]   = useState(null);

  const handleFetch = async () => {
    setLoading(true);
    try {
      const data = await getProfileApi();
      setResult({ ok: true, data });
    } catch (e) {
      setResult({ ok: false, data: e.message });
    }
    setLoading(false);
  };

  const visibleEntries = result?.ok
    ? Object.entries(result.data).filter(([k]) => !HIDDEN_FIELDS.includes(k))
    : [];

  return (
    <div className="card">
      <div className="card__header">
        <div className="card__icon card__icon--amber">🛡️</div>
        <div>
          <div className="card__title">Protected Profile</div>
          <div className="card__subtitle">GET /user/profile</div>
        </div>
      </div>

      <Alert type="warn">
        ⚠ This endpoint requires an active session. Try it <strong>before</strong> and{" "}
        <strong>after</strong> login!
      </Alert>

      <button
        className="btn btn--amber"
        style={{ marginTop: "14px" }}
        onClick={handleFetch}
        disabled={loading}
      >
        {loading ? <Spinner /> : "🔓"} Access My Profile
      </button>

      {visibleEntries.length > 0 && (
        <div className="profile-display">
          {visibleEntries.map(([k, v]) => (
            <div className="profile-row" key={k}>
              <span className="profile-row__key">{k}</span>
              <span className="profile-row__val">
                {k === "role" ? <span className="role-badge">{v}</span> : String(v)}
              </span>
            </div>
          ))}
        </div>
      )}

      <ResponseLog result={result} />
    </div>
  );
};

export default ProfileCard;

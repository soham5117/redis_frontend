import { useState } from "react";
import { getAdminApi, getAllUsersApi } from "../../api/api";
import Spinner from "../common/Spinner";
import ResponseLog from "../common/ResponseLog";
import Alert from "../common/Alert";

const AdminCard = () => {
  const [adminLoading, setAdminLoading]   = useState(false);
  const [usersLoading, setUsersLoading]   = useState(false);
  const [adminResult, setAdminResult]     = useState(null);
  const [usersResult, setUsersResult]     = useState(null);

  const handleAdmin = async () => {
    setAdminLoading(true);
    try {
      const data = await getAdminApi();
      setAdminResult({ ok: true, data });
    } catch (e) {
      setAdminResult({ ok: false, data: e.message });
    }
    setAdminLoading(false);
  };

  const handleAllUsers = async () => {
    setUsersLoading(true);
    try {
      const data = await getAllUsersApi();
      setUsersResult({ ok: true, data });
    } catch (e) {
      setUsersResult({ ok: false, data: e.message });
    }
    setUsersLoading(false);
  };

  const userRows = usersResult?.ok && typeof usersResult.data === "object"
    ? Object.values(usersResult.data)
    : [];

  return (
    <div className="card">
      <div className="card__header">
        <div className="card__icon card__icon--red">👑</div>
        <div>
          <div className="card__title">Admin Route</div>
          <div className="card__subtitle">GET /api/admin</div>
        </div>
      </div>

      <Alert type="error">
        🔒 ROLE=ADMIN required. Any other role receives <code>Access denied</code>.
      </Alert>

      <button
        className="btn btn--ghost"
        style={{ marginTop: "14px" }}
        onClick={handleAdmin}
        disabled={adminLoading}
      >
        {adminLoading ? <Spinner light /> : "⚡"} Test Admin Access
      </button>

      <ResponseLog result={adminResult} />

      <button
        className="btn btn--ghost"
        style={{ marginTop: "10px" }}
        onClick={handleAllUsers}
        disabled={usersLoading}
      >
        {usersLoading ? <Spinner light /> : "📋"} GET All Users (Auth Required)
      </button>

      {userRows.length > 0 && (
        <div className="users-table-wrap">
          <table className="users-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {userRows.map((u, i) => (
                <tr key={i}>
                  <td>{u.name || "—"}</td>
                  <td>{u.email}</td>
                  <td><span className="role-badge">{u.role}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ResponseLog result={usersResult} />
    </div>
  );
};

export default AdminCard;

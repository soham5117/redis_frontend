import { useState } from "react";
import { addUserApi } from "../../api/api";
import Spinner from "../common/Spinner";
import ResponseLog from "../common/ResponseLog";

const INITIAL_FORM = { name: "", email: "", password: "", role: "USER" };

const AddUserCard = () => {
  const [form, setForm]       = useState(INITIAL_FORM);
  const [loading, setLoading] = useState(false);
  const [result, setResult]   = useState(null);

  const handleAdd = async () => {
    setLoading(true);
    try {
      const data = await addUserApi(form);
      setResult({ ok: true, data });
      setForm(INITIAL_FORM);
    } catch (e) {
      setResult({ ok: false, data: e.message });
    }
    setLoading(false);
  };

  const set = (key) => (e) => setForm(f => ({ ...f, [key]: e.target.value }));

  return (
    <div className="card">
      <div className="card__header">
        <div className="card__icon card__icon--green">➕</div>
        <div>
          <div className="card__title">Create User</div>
          <div className="card__subtitle">POST /user/add</div>
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">Name</label>
        <input
          className="form-input"
          value={form.name}
          onChange={set("name")}
          placeholder="John Doe"
        />
      </div>

      <div className="form-group">
        <label className="form-label">Email</label>
        <input
          className="form-input"
          value={form.email}
          onChange={set("email")}
          placeholder="john@example.com"
        />
      </div>

      <div className="form-group">
        <label className="form-label">Password</label>
        <input
          type="password"
          className="form-input"
          value={form.password}
          onChange={set("password")}
          placeholder="••••••••"
        />
      </div>

      <div className="form-group">
        <label className="form-label">Role</label>
        <select className="form-select" value={form.role} onChange={set("role")}>
          <option value="USER">USER</option>
          <option value="ADMIN">ADMIN</option>
        </select>
      </div>

      <button className="btn btn--primary" onClick={handleAdd} disabled={loading}>
        {loading ? <Spinner /> : "💾"} Create User in Redis
      </button>

      <ResponseLog result={result} />
    </div>
  );
};

export default AddUserCard;

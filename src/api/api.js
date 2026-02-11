const API_BASE = "http://localhost:8080";

const request = async (method, path, body = null) => {
  const opts = {
    method,
    credentials: "include",
    headers: { "Content-Type": "application/json" },
  };
  if (body) opts.body = JSON.stringify(body);

  const res = await fetch(`${API_BASE}${path}`, opts);

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `HTTP ${res.status}`);
  }

  const ct = res.headers.get("content-type") || "";
  return ct.includes("application/json") ? res.json() : res.text();
};

// ─── Auth ──────────────────────────────────────────────────────────────────────
export const loginApi    = (data)    => request("POST", "/user/login", data);
export const logoutApi   = ()        => request("POST", "/user/logout");
export const getMeApi    = ()        => request("GET",  "/user/me");

// ─── User ─────────────────────────────────────────────────────────────────────
export const getProfileApi  = ()     => request("GET",  "/user/profile");
export const getAllUsersApi  = ()     => request("GET",  "/user/get/all");
export const addUserApi     = (data) => request("POST", "/user/add", data);
export const getUserByIdApi = (id)   => request("GET",  `/user/${id}`);
export const deleteUserApi  = (id)   => request("DELETE", `/user/${id}`);

// ─── Admin ────────────────────────────────────────────────────────────────────
export const getAdminApi    = ()             => request("GET",  "/api/admin");
export const getSecureApi   = ()     => request("GET",  "/user/secure");

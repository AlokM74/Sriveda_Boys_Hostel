import axios from "axios";

export const API = import.meta.env.VITE_API_URL || "http://localhost:8080";
const http = axios.create({ baseURL: API + "/api" });

const unwrap = (p) => p.then((r) => r.data.data);
export const get = (url, params) => unwrap(http.get(url, { params }));
export const post = (url, body) => unwrap(http.post(url, body));
export const put = (url, body) => unwrap(http.put(url, body));
export const del = (url) => unwrap(http.delete(url));
export const upload = (url, form) => unwrap(http.post(url, form));

/** Readable message from an API error (field errors are joined). */
export function errMsg(e) {
  const d = e.response?.data;
  if (d?.data && typeof d.data === "object") return Object.values(d.data).join(", ");
  return d?.message || (e.request ? "Cannot reach the server. Is the backend running?" : "Something went wrong");
}

/** Turns /uploads/x.jpg into a full URL. */
export const img = (u) => (u ? (u.startsWith("http") ? u : API + u) : null);

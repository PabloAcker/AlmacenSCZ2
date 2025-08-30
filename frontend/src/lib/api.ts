const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

export const apiFetch = async (url: string, options: RequestInit = {}) => {
  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;
  const headers = new Headers(options.headers || {});
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }
  return fetch(`${API_URL}${url}`, { ...options, headers });
};

export const getMemberships = async () => {
  const res = await apiFetch(`/memberships`, { cache: "no-store" });
  if (!res.ok) throw new Error("Error al obtener membresías");
  return res.json();
};
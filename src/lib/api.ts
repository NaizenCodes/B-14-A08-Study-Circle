import { authClient } from "./auth-client";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://b14-a08-backend.vercel.app";

export async function apiFetch(endpoint: string, options: RequestInit = {}) {
  let token: string | undefined;

  try {
    const { data } = await authClient.token();
    token = data?.token;
  } catch {
    // User is not logged in; continue without token for public routes
  }

  const res = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.msg || err.message || "Request failed");
  }

  return res.json();
}

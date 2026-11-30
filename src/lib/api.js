import { authClient } from "./auth-client";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

async function request(path, options = {}, withAuth = false) {
  const headers = { "Content-Type": "application/json", ...options.headers };

  if (withAuth) {
    const { data } = await authClient.token();
    if (!data?.token) {
      throw new Error("Please log in to continue.");
    }
    headers.Authorization = `Bearer ${data.token}`;
  }

  const res = await fetch(`${API_URL}${path}`, { ...options, headers });
  const body = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(body.message || "Something went wrong. Please try again.");
  }
  return body;
}

export const apiPublic = (path, options) => request(path, options, false);
export const apiPrivate = (path, options) => request(path, options, true);
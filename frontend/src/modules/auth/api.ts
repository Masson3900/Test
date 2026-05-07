import { api } from "../../shared/api/baseApi";

export async function login(username: string, password: string) {
  const body = new URLSearchParams();
  body.append("username", username);
  body.append("password", password);
  const { data } = await api.post("/auth/login", body, { headers: { "Content-Type": "application/x-www-form-urlencoded" } });
  return data as {
    access_token: string;
    refresh_token: string;
    role: string;
    username: string;
    name: string;
    surname: string;
  };
}

export async function refreshTokens(refreshToken: string) {
  const { data } = await api.post("/auth/refresh", { refresh_token: refreshToken });
  return data as { access_token: string; refresh_token: string };
}

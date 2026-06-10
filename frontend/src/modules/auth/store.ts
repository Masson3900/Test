export type AuthState = {
  token: string | null;
  refreshToken: string | null;
  role: string | null;
  username: string | null;
  name: string | null;
  surname: string | null;
};

const cleanValue = (v: string | null): string | null => {
  if (v === null || v === "undefined" || v === "null") return null;
  return v;
};

export const getAuth = (): AuthState => ({
  token: cleanValue(localStorage.getItem("token")),
  refreshToken: cleanValue(localStorage.getItem("refresh_token")),
  role: cleanValue(localStorage.getItem("role")),
  username: cleanValue(localStorage.getItem("username")),
  name: cleanValue(localStorage.getItem("name")),
  surname: cleanValue(localStorage.getItem("surname")),
});

export const saveAuth = (
  token: string,
  refreshToken: string,
  role: string,
  username: string,
  name: string,
  surname: string,
) => {
  localStorage.setItem("token", token);
  localStorage.setItem("refresh_token", refreshToken);
  localStorage.setItem("role", role);
  localStorage.setItem("username", username);
  localStorage.setItem("name", name);
  localStorage.setItem("surname", surname);
};

export const updateTokens = (token: string, refreshToken: string) => {
  localStorage.setItem("token", token);
  localStorage.setItem("refresh_token", refreshToken);
};

export const isTokenExpired = (token: string | null): boolean => {
  if (!token) return true;
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    if (!payload.exp) return false;
    return Date.now() >= payload.exp * 1000;
  } catch {
    return true;
  }
};

export const clearAuth = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("refresh_token");
  localStorage.removeItem("role");
  localStorage.removeItem("username");
  localStorage.removeItem("name");
  localStorage.removeItem("surname");
};

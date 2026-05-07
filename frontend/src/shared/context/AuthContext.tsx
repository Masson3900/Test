import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { getAuth, saveAuth, clearAuth } from "../../modules/auth/store";

interface AuthState {
  token: string | null;
  refreshToken: string | null;
  role: string | null;
  username: string | null;
  name: string | null;
  surname: string | null;
}

interface AuthContextType {
  auth: AuthState | null;
  login: (data: any) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [auth, setAuth] = useState<AuthState | null>(null);

  useEffect(() => {
    const authData = getAuth();
    setAuth(authData);
  }, []);

  const login = (data: any) => {
    const authData = {
      token: data.access_token,
      refreshToken: data.refresh_token || null,
      role: data.role,
      username: data.username,
      name: data.name || null,
      surname: data.surname || null,
    };
    saveAuth(
      authData.token,
      authData.refreshToken,
      authData.role,
      authData.username,
      authData.name || "",
      authData.surname || ""
    );
    setAuth(authData);
  };

  const logout = () => {
    clearAuth();
    setAuth(null);
  };

  return (
    <AuthContext.Provider value={{ auth, login, logout, isAuthenticated: !!auth?.token }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}

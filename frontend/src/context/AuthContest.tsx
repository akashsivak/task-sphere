import React, { createContext, useContext, useState, ReactNode } from "react";

type User = { id: number; name: string; email: string; role: string } | null;
export const AuthContext = createContext<any>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const tokenStored = localStorage.getItem("token");
  const userStored = localStorage.getItem("user");
  const [token, setToken] = useState<string | null>(tokenStored || null);
  const [user, setUser] = useState<User>(userStored ? JSON.parse(userStored) : null);

  const setAuth = (t: string | null, u: any | null) => {
    setToken(t);
    setUser(u);
    if (t) localStorage.setItem("token", t); else localStorage.removeItem("token");
    if (u) localStorage.setItem("user", JSON.stringify(u)); else localStorage.removeItem("user");
  };

  return <AuthContext.Provider value={{ token, user, setAuth }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);

import React, { createContext, useContext, useMemo, useState, useEffect } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("auth") || "null");
      if (saved && saved.token) {
        setUser(saved.user || { email: "", role: "farmer" });
        setToken(saved.token);
      }
    } catch {}
  }, []);

  const login = async ({ email, password, role = "farmer" }) => {
    const fakeToken = "demo-token";
    const next = { 
      token: fakeToken, 
      user: { 
        email, 
        role: role || "farmer",
        name: email.split('@')[0]
      } 
    };
    localStorage.setItem("auth", JSON.stringify(next));
    setUser(next.user);
    setToken(next.token);
    return next;
  };

  const logout = () => {
    localStorage.removeItem("auth");
    setUser(null);
    setToken(null);
  };

  const hasRole = (requiredRole) => {
    if (!user) return false;
    if (requiredRole === "any") return true;
    return user.role === requiredRole;
  };

  const hasAnyRole = (roles) => {
    if (!user) return false;
    return roles.includes(user.role);
  };

  const value = useMemo(() => ({ 
    user, 
    token, 
    isAuthenticated: !!token, 
    login, 
    logout, 
    hasRole, 
    hasAnyRole 
  }), [user, token]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}



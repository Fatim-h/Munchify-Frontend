import { createContext, useContext, useState} from "react";
import type { ReactNode } from "react";

type Role = "admin" | "user" | null;

type AuthContextType = {
  role: Role;
  login: (role: Role) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role>(
    (localStorage.getItem("role") as Role) || null
  );

  function login(newRole: Role) {
    setRole(newRole);
    if (newRole) localStorage.setItem("role", newRole);
  }

  function logout() {
    setRole(null);
    localStorage.removeItem("role");
  }

  return (
    <AuthContext.Provider value={{ role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
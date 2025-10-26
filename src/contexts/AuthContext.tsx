import { createContext, useContext, useState, type ReactNode } from "react";
import type { UserType, UserRole } from "@/data/navigationData";

export type { UserType, UserRole };

export interface User {
  id: string;
  name: string;
  email: string;
  user_type?: UserType;
  role?: UserRole;
}

interface AuthContextType {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  // Par défaut, on met l'utilisateur en superadmin
  const [user, setUser] = useState<User | null>({
    id: "1",
    name: "Super Admin",
    email: "superadmin@example.com",
    user_type: "superadmin",
  });

  const login = (userData: User) => {
    setUser(userData);
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

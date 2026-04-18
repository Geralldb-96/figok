import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface User {
  id: string;
  email: string;
  name: string;
  role: "user" | "admin";
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  loginAdmin: (email: string, password: string) => Promise<boolean>;
  register: (email: string, password: string, name: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users database (en producción esto estaría en un backend)
const MOCK_USERS = [
  { id: "1", email: "user@techcloud.com", password: "user123", name: "Usuario Demo", role: "user" as const },
  { id: "2", email: "admin@techcloud.com", password: "admin123", name: "Admin TechCloud", role: "admin" as const },
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }
  }, [user]);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simular llamada a API
    await new Promise((resolve) => setTimeout(resolve, 500));

    const foundUser = MOCK_USERS.find(
      (u) => u.email === email && u.password === password && u.role === "user"
    );

    if (foundUser) {
      const { password: _, ...userWithoutPassword } = foundUser;
      setUser(userWithoutPassword);
      return true;
    }

    // También permitir usuarios registrados desde localStorage
    const registeredUsers = JSON.parse(localStorage.getItem("registered_users") || "[]");
    const registeredUser = registeredUsers.find(
      (u: any) => u.email === email && u.password === password
    );

    if (registeredUser) {
      const { password: _, ...userWithoutPassword } = registeredUser;
      setUser(userWithoutPassword);
      return true;
    }

    return false;
  };

  const loginAdmin = async (email: string, password: string): Promise<boolean> => {
    // Simular llamada a API
    await new Promise((resolve) => setTimeout(resolve, 500));

    const foundAdmin = MOCK_USERS.find(
      (u) => u.email === email && u.password === password && u.role === "admin"
    );

    if (foundAdmin) {
      const { password: _, ...userWithoutPassword } = foundAdmin;
      setUser(userWithoutPassword);
      return true;
    }

    return false;
  };

  const register = async (email: string, password: string, name: string): Promise<boolean> => {
    // Simular llamada a API
    await new Promise((resolve) => setTimeout(resolve, 500));

    // Verificar si el email ya existe
    const existingUser = MOCK_USERS.find((u) => u.email === email);
    const registeredUsers = JSON.parse(localStorage.getItem("registered_users") || "[]");
    const existingRegistered = registeredUsers.find((u: any) => u.email === email);

    if (existingUser || existingRegistered) {
      return false;
    }

    // Crear nuevo usuario
    const newUser = {
      id: Date.now().toString(),
      email,
      password,
      name,
      role: "user" as const,
    };

    registeredUsers.push(newUser);
    localStorage.setItem("registered_users", JSON.stringify(registeredUsers));

    const { password: _, ...userWithoutPassword } = newUser;
    setUser(userWithoutPassword);
    return true;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        loginAdmin,
        register,
        logout,
        isAuthenticated: !!user,
        isAdmin: user?.role === "admin",
      }}
    >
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


import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

export type User = {
  id: string;
  name: string;
  email: string;
};

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (
    name: string,
    email: string,
    password: string
  ) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

const STORAGE_KEY = "pocketledger_mock_user";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const storedUser = localStorage.getItem(STORAGE_KEY);
      return storedUser ? JSON.parse(storedUser) as User : null;
    } catch {
      return null;
    }
  });

  const login = async (email: string, password: string) => {
    if (!email.trim() || !password) {
      throw new Error("Please enter your email and password.");
    }

    // Mock authentication only.
    // Replace with .NET 10 API integration later.
    const mockUser: User = {
      id: "mock-user-001",
      name: email.split("@")[0],
      email,
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(mockUser));
    setUser(mockUser);
  };

  const register = async (
    name: string,
    email: string,
    password: string
  ) => {
    if (!name.trim() || !email.trim() || !password) {
      throw new Error("Please complete all required fields.");
    }

    if (password.length < 8) {
      throw new Error("Password must be at least 8 characters.");
    }

    // Mock registration only.
    const newUser: User = {
      id: crypto.randomUUID(),
      name,
      email,
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
    setUser(newUser);
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider.");
  }

  return context;
}

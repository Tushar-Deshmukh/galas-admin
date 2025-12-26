import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import authService from "../services/auth_service";

type User = {
  email: string;
};

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: () => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const initSession = async () => {
    try {
      const res = await authService.adminSession();

      if (res.status === "failure" || !res.data.authenticated) {
        setUser(null);
        return;
      }

      setUser({ email: res.data.user.email });
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const fetchUserProfile = async () => {
    try {
      const response = await authService.userProfile();
      if (response.status === "failure" || !response.data) {
        setUser(null);
        return;
      }

      setUser({ email: response.data.email });
    } catch (error) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const login = async () => {
    await fetchUserProfile();
  };

  const logout = () => {
    setUser(null);
  };

  const isAuthenticated = !!user;

  useEffect(() => {
    initSession();
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated, login, logout, loading }}
    >
      {!loading && children}
    </AuthContext.Provider>
  );
};

// Hook for using AuthContext easily
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

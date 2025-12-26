import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

type AuthGuardProps = {
  children: React.ReactNode;
};

export default function AuthGuard({ children }: AuthGuardProps) {
  const location = useLocation();
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        Checking session...
      </div>
    );
  }

  if (!isAuthenticated && !loading) {
    return <Navigate to="/" replace state={{ from: location }} />;
  }

  return <>{children}</>;
}

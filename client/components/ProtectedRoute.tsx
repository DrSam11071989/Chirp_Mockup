import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [userRole, setUserRole] = useState<string | null>(null);

  useEffect(() => {
    const checkAuth = () => {
      const userStr = localStorage.getItem("chirp-user");
      if (userStr) {
        const user = JSON.parse(userStr);
        setIsAuthenticated(true);
        setUserRole(user.role);

        // Redirect applicants to their dedicated dashboard
        if (user.role === "applicant" && window.location.pathname !== "/applicant-dashboard") {
          window.location.href = "/applicant-dashboard";
          return;
        }
      } else {
        setIsAuthenticated(false);
      }
    };

    checkAuth();
  }, []);

  // Loading state
  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Redirect to marketing page if not authenticated
  if (!isAuthenticated) {
    return <Navigate to="/marketing" replace />;
  }

  // Prevent non-applicants from accessing applicant dashboard
  if (window.location.pathname === "/applicant-dashboard" && userRole !== "applicant") {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
}

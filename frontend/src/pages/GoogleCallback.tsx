// frontend/src/pages/GoogleCallback.tsx
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const GoogleCallback = () => {
  const navigate = useNavigate();

  useEffect(() => {
    async function finalize() {
      try {
        const backendUrl = (import.meta as any).env?.VITE_API_URL || "http://localhost:3000";
        const res = await fetch(`${backendUrl}/api/auth/me`, {
          method: "GET",
          credentials: "include", // include HttpOnly cookie
        });

        if (res.ok) {
          // user is authenticated; frontend can fetch profile or redirect to /profile
          navigate("/profile");
        } else {
          // not authenticated
          navigate("/login");
        }
      } catch (err) {
        console.error("Error finalizing Google sign-in:", err);
        navigate("/login");
      }
    }

    finalize();
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-lg font-medium">Signing you in...</h2>
        <p className="text-sm text-muted-foreground mt-2">Please wait while we complete sign in.</p>
      </div>
    </div>
  );
};

export default GoogleCallback;
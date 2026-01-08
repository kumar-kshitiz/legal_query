import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/Button";
import { useState } from "react";
import { signIn } from "../lib/login.api";


export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSignin = async () => {
    setError(null);
    setLoading(true);
    try {
      const data = await signIn(email, password);
      // if (data && data.token) {
      //   localStorage.setItem("token", data.token);
        navigate("/profile");
      // } else {
      //   setError(data.message || "Invalid credentials");
      // }
    } catch (err: any) {
      setError(err?.message || "Sign in failed");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignin = () => {
    // Redirect to backend Google OAuth endpoint (use Vite env variable)
    const backendUrl = (import.meta as any).env?.VITE_API_URL || "http://localhost:3000";
    window.location.href = `${backendUrl}/auth/google`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#4FC1FF] via-[#FFFFFF] to-[#33405B] flex flex-col bg-white">
      <Navbar />
      <div className="flex flex-1 items-center justify-center px-4 py-12">
        <div className="bg-[#0F1C24E8] rounded-2xl shadow-xl w-full max-w-md p-8 font-['Segoe_UI']">
          <h2 className="text-white text-xl font-semibold mb-6">
            Welcome Back
          </h2>

          <Button
            onClick={handleGoogleSignin}
            variant="Blue"
            className="w-full text-black font-medium rounded-md py-2 mb-6 hover:opacity-90"
          >
            <img
              src="https://www.svgrepo.com/show/355037/google.svg"
              alt="Google"
              className="inline-block w-4 h-4 mr-2"
            />
            Sign in with Google
          </Button>

          <div className="space-y-5">
            <div>
              <label className="block text-sm text-gray-300 mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full bg-[#12202A] text-white text-sm rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-[#4FC1FF]"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full bg-[#12202A] text-white text-sm rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-[#4FC1FF]"
              />
            </div>
          </div>

          {error && <p className="text-red-400 text-sm mt-3">{error}</p>}

          <Button
            onClick={handleSignin}
            variant="Blue"
            className="w-full mt-8"
            disabled={loading}
          >
            {loading ? "Signing in..." : "Sign In"}
          </Button>

          <p className="text-gray-400 text-xs text-center mt-4">
            Don’t have an account?{" "}
            <span
              onClick={() => navigate("/signup")}
              className="text-[#4FC1FF] cursor-pointer hover:underline"
            >
              Sign up
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

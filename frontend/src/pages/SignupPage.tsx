import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/Button";

export default function SignupPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#4FC1FF] via-[#FFFFFF] to-[#33405B] flex flex-col bg-white">
      <Navbar />
      <div className="flex flex-1 items-center justify-center px-4 py-12">
        <div className="bg-[#1E2A35] rounded-2xl shadow-xl w-full max-w-md p-8 font-['Segoe_UI']">
          <h2 className="text-white text-xl font-semibold mb-6">
            Welcome Back
          </h2>

          <Button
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
                placeholder="Enter your password"
                className="w-full bg-[#12202A] text-white text-sm rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-[#4FC1FF]"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">
                Confirm Password
              </label>
              <input
                type="password"
                placeholder="Enter your password again"
                className="w-full bg-[#12202A] text-white text-sm rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-[#4FC1FF]"
              />
            </div>
          </div>

          <Button variant="Blue" className="w-full mt-8">
            Sign Up
          </Button>

          <p className="text-gray-400 text-xs text-center mt-4">
            Already have an account?{" "}
            <span
              onClick={() => navigate("/login")}
              className="text-[#4FC1FF] cursor-pointer hover:underline"
            >
              Sign in
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

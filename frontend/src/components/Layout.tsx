import React, { useState, useEffect } from "react";
import {
  FaUser,
  FaHome,
  FaTachometerAlt,
  FaClipboardList,
  FaInfoCircle,
  FaBars,
  FaTimes,
  FaSignOutAlt,
} from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../lib/auth.api";
import { useAuth } from "../hooks/useAuth";
import hashSeed from "../config/avatar";
import { fetchMyQueries } from "../lib/query.api";
import type { QueryItem } from "../lib/query.api";

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const [avatarSeed, setAvatarSeed] = useState<string>("");

  useEffect(() => {
    if (user?.email) {
      hashSeed(user.email).then(setAvatarSeed);
    }
  }, [user]);

  const handleLogout = async () => {
  try {
    await logout();  
  } catch (error) {
    console.error("Logout failed:", error);
  } finally {
    // hard reset auth state
    window.location.replace("/login");
  }
};

  
  //  Handle Responses click
  // Navigate to non-closed query if exists
  
  const handleResponsesClick = async () => {
    try {
      const queries: QueryItem[] = await fetchMyQueries();

      const activeQuery = queries.find(
        (q) => q.status !== "closed"
      );

      if (activeQuery) {
        navigate(`/UserQuery?queryId=${activeQuery._id}`);
      } else {
        navigate("/UserQuery");
      }
    } catch {
      navigate("/UserQuery");
    }
  };

  const menuItems = [
    { name: "Home Page", icon: <FaHome />, path: "/" },
    { name: "Responses", icon: <FaClipboardList />, path: "/UserQuery" },
    // { name: "Dashboard", icon: <FaTachometerAlt />, path: "/UserDashboard" },
    { name: "Profile", icon: <FaUser />, path: "/Profile" },
    { name: "About", icon: <FaInfoCircle />, path: "/about" },
  ];

  return (
    <div className="min-h-screen font-[Manrope] flex flex-col bg-[#F9FCFF] text-[#0D171C] relative overflow-x-hidden">
      {/* Header */}
      <header className="w-full flex justify-between items-center px-4 sm:px-6 py-4 border-b border-gray-200">
        <Link
          to="/"
          className="text-2xl font-bold text-[#0D171C] hover:text-[#4FC1FF] transition"
        >
          LegalSolution
        </Link>
        <button
          className="md:hidden text-2xl text-[#0D171C]"
          onClick={() => setMenuOpen(true)}
        >
          <FaBars />
        </button>
      </header>

      {/* Main Section */}
      <div className="flex flex-grow flex-col md:flex-row mt-6 mb-12 px-4 sm:px-6 lg:px-12 gap-6">
        {/* Sidebar */}
        <aside className="w-full md:w-64 bg-[#F7FAFC] border border-gray-200 md:border-r rounded-lg md:rounded-none hidden md:flex flex-col items-start p-6 shrink-0">
          <div className="flex items-center space-x-3 mb-8">
            <img
              src={`https://api.dicebear.com/7.x/identicon/svg?seed=${avatarSeed}`}
              alt="Profile"
              className="w-10 h-10 rounded-full"
            />
            <span className="font-semibold">
              {loading
                ? "Loading..."
                : user?.fullName || user?.FirstName || "User"}
            </span>
          </div>

          <nav className="flex flex-col w-full space-y-2">
            {menuItems.map((item) =>
              item.name === "Responses" ? (
                <button
                  key={item.name}
                  onClick={handleResponsesClick}
                  className={`flex items-center gap-3 px-3 py-2 rounded-md text-left ${
                    activeTab === item.name
                      ? "bg-[#E5F0F5] font-medium"
                      : "hover:bg-gray-100"
                  }`}
                >
                  {item.icon}
                  <span>{item.name}</span>
                </button>
              ) : (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center gap-3 px-3 py-2 rounded-md ${
                    activeTab === item.name
                      ? "bg-[#E5F0F5] font-medium"
                      : "hover:bg-gray-100"
                  }`}
                >
                  {item.icon}
                  <span>{item.name}</span>
                </Link>
              )
            )}
          </nav>

          {/* Logout (Desktop) */}
          <button
            onClick={handleLogout}
            className="mt-auto flex items-center gap-3 px-3 py-2 rounded-md text-red-600 hover:bg-red-200 w-full"
          >
            <FaSignOutAlt />
            <span>Logout</span>
          </button>
        </aside>

        {/* Page Content */}
        <main className="flex-grow bg-[#F7FAFC] shadow-sm rounded-lg p-4 sm:p-6 md:p-8 w-full max-w-full overflow-x-auto">
          {children}
        </main>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-[75%] sm:w-[60%] bg-gradient-to-b from-[#2075A3] to-[#0C2C3D] text-white shadow-lg border-l border-white/20 z-50 transform transition-transform duration-300 ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center px-5 py-4 border-b border-white/20">
          <h2 className="text-xl font-semibold">Menu</h2>
          <FaTimes
            className="text-xl cursor-pointer hover:text-[#4FC1FF]"
            onClick={() => setMenuOpen(false)}
          />
        </div>

        <div className="flex flex-col px-6 py-6 space-y-4 text-base">
          {menuItems.map((item) =>
            item.name === "Responses" ? (
              <button
                key={item.name}
                onClick={() => {
                  setMenuOpen(false);
                  handleResponsesClick();
                }}
                className={`flex items-center gap-3 ${
                  activeTab === item.name
                    ? "text-[#4FC1FF] font-medium"
                    : "hover:text-[#4FC1FF]"
                }`}
              >
                {item.icon}
                {item.name}
              </button>
            ) : (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center gap-3 ${
                  activeTab === item.name
                    ? "text-[#4FC1FF] font-medium"
                    : "hover:text-[#4FC1FF]"
                }`}
              >
                {item.icon}
                {item.name}
              </Link>
            )
          )}

          {/* Logout (Mobile) */}
          <button
            onClick={() => {
              setMenuOpen(false);
              handleLogout();
            }}
            className="flex items-center gap-3 text-red-300 hover:text-red-400 mt-6"
          >
            <FaSignOutAlt />
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Layout;

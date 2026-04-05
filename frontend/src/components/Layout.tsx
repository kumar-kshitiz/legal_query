import React, { useState, useEffect, useCallback } from "react";
import {
  FaUser,
  FaHome,
  FaClipboardList,
  FaInfoCircle,
  FaBars,
  FaTimes,
  FaSignOutAlt,
} from "react-icons/fa";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { logout } from "../lib/auth.api";
import { useAuth } from "../hooks/useAuth";
import hashSeed from "../config/avatar";
import { fetchMyQueries } from "../lib/query.api";
import type { QueryItem } from "../lib/query.api";

interface LayoutProps {
  children: React.ReactNode;
  activeTab?: string;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [avatarSeed, setAvatarSeed] = useState<string>("");
  
  const navigate = useNavigate();
  const location = useLocation();
  const { user, loading } = useAuth();

  // Determine active tab based on current URL path
  const getActiveTab = useCallback(() => {
    const path = location.pathname;
    if (path === "/") return "Home Page";
    if (path.startsWith("/UserQuery")) return "Responses";
    if (path.startsWith("/profile")) return "Profile";
    if (path.startsWith("/about")) return "About";
    return "";
  }, [location.pathname]);

  useEffect(() => {
    if (user?.email) {
      hashSeed(user.email).then(setAvatarSeed);
    }
  }, [user]);

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error);
      window.location.replace("/login"); // Fallback
    }
  };

  const handleResponsesNavigation = async () => {
    try {
      const queries: QueryItem[] = await fetchMyQueries();
      const activeQuery = queries.find((q) => q.status !== "closed");
      if (activeQuery) {
        navigate(`/UserQuery?queryId=${activeQuery._id}`);
      } else {
        navigate("/UserQuery");
      }
    } catch {
      navigate("/UserQuery");
    } finally {
      setMenuOpen(false);
    }
  };

  const menuItems = [
    { name: "Home Page", icon: <FaHome />, path: "/" },
    { name: "Responses", icon: <FaClipboardList />, path: "/UserQuery", isDynamic: true },
    { name: "Profile", icon: <FaUser />, path: "/profile" },
    { name: "About", icon: <FaInfoCircle />, path: "/about" },
  ];

  const activeTab = getActiveTab();

  return (
    <div className="min-h-screen font-['Kumbh_Sans'] flex flex-col bg-[#F4F7FA] text-[#242F46] relative overflow-x-hidden">
      
      {/* BRAND TOP GLOW */}
      <div className="absolute top-0 left-0 w-full h-[400px] bg-gradient-to-b from-[#4FC1FF]/20 to-transparent pointer-events-none z-0" />

      {/* Header */}
      <header className="w-full flex justify-between items-center px-6 sm:px-12 py-5 bg-white/70 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <Link
          to="/"
          className="text-2xl font-bold text-[#242F46] hover:text-[#4FC1FF] transition-all tracking-tight"
        >
          Legal<span className="text-[#4FC1FF]">Solution</span>
        </Link>
        <button
          className="md:hidden text-2xl text-[#242F46] p-2 hover:bg-gray-100 rounded-lg transition-colors"
          onClick={() => setMenuOpen(true)}
        >
          <FaBars />
        </button>
      </header>

      {/* Main Section */}
      <div className="flex flex-grow flex-col md:flex-row mt-8 mb-12 px-4 sm:px-6 lg:px-12 gap-8 relative z-10">
        
        {/* Sidebar (Desktop) */}
        <aside className="w-full md:w-72 hidden md:flex flex-col shrink-0">
          <div className="bg-white border border-gray-100 rounded-[27px] p-6 shadow-[0_10px_30px_rgba(0,0,0,0.04)] flex flex-col h-fit sticky top-28">
            
            {/* User Profile Section */}
            <div className="flex items-center space-x-4 mb-10 p-3 bg-gray-50 rounded-2xl border border-gray-100">
              <div className="w-10 h-10 rounded-full border border-[#4FC1FF]/30 bg-white shadow-sm overflow-hidden flex items-center justify-center">
                {avatarSeed ? (
                   <img
                   src={`https://api.dicebear.com/7.x/identicon/svg?seed=${avatarSeed}`}
                   alt="profile"
                   className="w-full h-full object-cover"
                 />
                ) : (
                  <div className="w-full h-full bg-gray-200 animate-pulse" />
                )}
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-[#242F46] text-sm truncate w-32">
                  {loading ? "Loading..." : user?.fullName || user?.FirstName || "Guest User"}
                </span>
                <span className="text-[10px] text-[#4FC1FF] font-bold uppercase tracking-widest">Inquirer</span>
              </div>
            </div>

            {/* Navigation */}
            <nav className="flex flex-col w-full space-y-2">
              {menuItems.map((item) => {
                const isActive = activeTab === item.name;
                const baseClasses = `flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 font-bold text-sm w-full text-left ${
                  isActive
                    ? "bg-[#242F46] text-white shadow-lg shadow-gray-200"
                    : "text-gray-500 hover:bg-gray-50 hover:text-[#242F46]"
                }`;

                return item.isDynamic ? (
                  <button key={item.name} onClick={handleResponsesNavigation} className={baseClasses}>
                    <span className={isActive ? "text-[#4FC1FF]" : "text-gray-400"}>{item.icon}</span>
                    <span>{item.name}</span>
                  </button>
                ) : (
                  <Link key={item.name} to={item.path} className={baseClasses}>
                    <span className={isActive ? "text-[#4FC1FF]" : "text-gray-400"}>{item.icon}</span>
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </nav>

            <button
              onClick={handleLogout}
              className="mt-8 flex items-center gap-4 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 transition-all font-bold text-sm"
            >
              <FaSignOutAlt />
              <span>Logout</span>
            </button>
          </div>
        </aside>

        {/* Page Content Area */}
        <main className="flex-grow w-full max-w-full">
          {children}
        </main>
      </div>

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-[80%] sm:w-[60%] bg-[#242F46] text-white shadow-2xl z-[60] transform transition-transform duration-500 ease-in-out ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center px-6 py-6 border-b border-white/10">
          <h2 className="text-xl font-bold tracking-tight">Legal<span className="text-[#4FC1FF]">Solutions</span></h2>
          <button 
            onClick={() => setMenuOpen(false)}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <FaTimes className="text-2xl" />
          </button>
        </div>

        <div className="flex flex-col px-8 py-10 space-y-6">
          {menuItems.map((item) => {
            const isActive = activeTab === item.name;
            return (
              <button
                key={item.name}
                onClick={() => {
                  if (item.isDynamic) {
                    handleResponsesNavigation();
                  } else {
                    navigate(item.path);
                    setMenuOpen(false);
                  }
                }}
                className={`flex items-center gap-4 text-lg font-bold text-left transition-colors ${
                  isActive ? "text-[#4FC1FF]" : "text-white/70 hover:text-white"
                }`}
              >
                <span className="opacity-80">{item.icon}</span>
                <span>{item.name}</span>
              </button>
            );
          })}

          <button
            onClick={handleLogout}
            className="flex items-center gap-4 text-red-400 font-bold text-lg pt-10 border-t border-white/10 text-left"
          >
            <FaSignOutAlt />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Mobile Overlay */}
      {menuOpen && (
        <div 
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[55] md:hidden"
          onClick={() => setMenuOpen(false)}
        />
      )}
    </div>
  );
};

export default Layout;
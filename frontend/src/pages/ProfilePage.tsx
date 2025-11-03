import React, { useState } from "react";
import Footer from "../components/Footer";
import {
  FaUser,
  FaHome,
  FaClipboardList,
  FaInfoCircle,
  FaBars,
  FaTimes,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const ProfilePage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen font-[Manrope] flex flex-col bg-[#F9FCFF] text-[#0D171C] relative overflow-x-hidden">
      <header className="w-full flex justify-between items-center px-6 py-4 border-b border-gray-200">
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

      <div className="flex flex-grow mt-8 mb-12 px-6 lg:px-24">
        <aside className="w-64 bg-[#F7FAFC] border-r border-gray-200 hidden md:flex flex-col items-start p-6 rounded-lg">
          <div className="flex items-center space-x-3 mb-8">
            <img
              src="https://i.pravatar.cc/40"
              alt="Profile"
              className="w-10 h-10 rounded-full"
            />
            <span className="font-semibold">Piyush Pal</span>
          </div>
          <nav className="flex flex-col w-full space-y-2">
            <Link
              to="/"
              className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100"
            >
              <FaHome />
              <span>Home Page</span>
            </Link>
            <Link
              to="/UserQuery"
              className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100"
            >
              <FaClipboardList />
              <span>Ask a query</span>
            </Link>
            <Link
              to="/about"
              className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-100"
            >
              <FaInfoCircle />
              <span>About</span>
            </Link>
            <div className="flex items-center gap-3 px-3 py-2 rounded-md bg-[#E5F0F5] font-medium">
              <FaUser />
              <span>Profile</span>
            </div>
          </nav>
        </aside>

        <main className="flex-grow bg-[#F7FAFC] shadow-sm rounded-lg p-8 mx-auto max-w-3xl">
          <h1 className="text-4xl font-semibold text-gray-900 mb-1">Profile</h1>
          <p className="text-md text-[#4580A1] mb-8">
            Manage your account settings and preferences.
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">Personal Information</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#4FC1FF]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input
                  type="email"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#4FC1FF]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  Phone Number
                </label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#4FC1FF]"
                />
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Security</h2>
            <div className="relative">
              <label className="block text-sm font-medium mb-1">Password</label>
              <input
                type={showPassword ? "text" : "password"}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#4FC1FF] pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-9 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </section>

          <button className="mt-6 px-4 py-2 bg-[#4FC1FF] text-black font-bold rounded-md hover:opacity-90">
            Update Profile
          </button>
        </main>
      </div>

      <Footer />

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-[70%] sm:w-[50%] bg-gradient-to-b from-[#2075A3] to-[#0C2C3D] text-white shadow-lg border-l border-white/20 z-50 transform transition-transform duration-300 ${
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
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-3 hover:text-[#4FC1FF]"
          >
            <FaHome /> Home Page
          </Link>
          <Link
            to="/UserQuery"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-3 hover:text-[#4FC1FF]"
          >
            <FaClipboardList /> Ask a query
          </Link>
          <Link
            to="/about"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-3 hover:text-[#4FC1FF]"
          >
            <FaInfoCircle /> About
          </Link>
          <div className="flex items-center gap-3 text-[#4FC1FF] font-medium">
            <FaUser /> Profile
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;

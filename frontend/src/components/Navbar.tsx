import React, { useState } from 'react';
import { FaSearch, FaBars, FaUserCircle, FaTimes } from 'react-icons/fa';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from "../hooks/useAuth";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);

  const links = [
    { label: 'Home', path: '/' },
    { label: 'Help' },
    { label: 'Ask a Query', path: '/ask-query' },
    { label: 'About Us', path: '/about' },
  ];

  const helpDropdown = [
    { label: 'Startup Compliance', path: '/startup' },
    { label: 'Dispute Resolution', path: '/dispute' },
    { label: 'Civil and Personal Issues', path: '/civil' },
    { label: 'Miscellaneous', path: '/miscellaneous' },
    // { label: 'Legal Aid & Access', path: '/dispute' },
    { label: 'Legal Initiatives', path: '/initiatives' },
  ];
  const { isAuthenticated, loading } = useAuth();

  const handleProfileClick = () => {
    if (loading) return; 
    navigate(isAuthenticated ? "/profile" : "/login");
  };

  return (
    
    <nav className="w-full bg-transparent py-6 px-6 flex items-center justify-between font-['Segoe_UI'] z-50 relative">
      {/* Logo */}
      <Link to="/" className="text-white font-bold text-xl md:text-2xl whitespace-nowrap">
        Legal Solutions
      </Link>

      {/* Desktop Links */}
      <div className="hidden lg:flex items-center justify-center bg-black/25 backdrop-blur-[58.9px] rounded-full px-20 py-1 gap-12 text-white text-base relative">
        {links.map((link, index) => {
          const isActive = location.pathname === link.path;
          const isHelp = link.label === 'Help';

          return isHelp ? (
            <div key={index} className="relative">
              <button
                onClick={() => setHelpOpen((prev) => !prev)}
                className={`flex items-center gap-1 rounded-md px-3 py-1 transition duration-150 ${
                  location.pathname.startsWith('/help')
                    ? 'scale-105 font-semibold'
                    : 'hover:scale-105'
                }`}
              >
                {link.label}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className={`w-4 h-4 mt-1 transform transition-transform duration-200 ${
                    helpOpen ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {helpOpen && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-black/50 rounded-md shadow-lg z-50">
                  {helpDropdown.map((item, i) => (
                    <Link
                      key={i}
                      to={item.path}
                      className="block px-4 py-2 text-sm hover:scale-105"
                      onClick={() => setHelpOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <Link
              key={index}
              to={link.path ?? '/'}
              className={`rounded-md px-3 py-1 transition transform duration-150 ${
                isActive ? 'scale-105 font-semibold' : 'hover:scale-105'
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </div>

      {/* Right Icons */}
      <div className="flex items-center gap-6">
        <div className="hidden md:flex items-center gap-12">
          <FaSearch className="w-5 h-5 text-white hover:text-teal-200 cursor-pointer" />
          {/* Profile icon redirects to Login */}
          <FaUserCircle
            className="w-6 h-6 text-white hover:text-teal-200 cursor-pointer"
            onClick={handleProfileClick}
          />
        </div>

        <div className="md:hidden">
          <FaBars
            className="w-6 h-6 text-white cursor-pointer"
            onClick={() => setMenuOpen(true)}
          />
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-[75%] sm:w-[60%] 
        bg-gradient-to-b from-[#2075A3] to-[#0C2C3D] 
        shadow-lg text-white z-[100] transform transition-transform duration-300 ${
          menuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex justify-end p-4">
          <FaTimes
            className="w-6 h-6 text-white cursor-pointer"
            onClick={() => setMenuOpen(false)}
          />
        </div>

        <div className="flex flex-col items-start gap-4 px-6">
          {links.map((link, index) => {
            const isActive = location.pathname === link.path;
            const isHelp = link.label === 'Help';

            return isHelp ? (
              <div key={index} className="w-full">
                <button
                  onClick={() => setHelpOpen((prev) => !prev)}
                  className="w-full text-left py-2 text-lg border-b border-white/20 flex items-center justify-between hover:bg-white/10"
                >
                  {link.label}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className={`w-5 h-5 ml-2 transform transition-transform duration-200 ${
                      helpOpen ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {helpOpen && (
                  <div className="ml-4 mt-1">
                    {helpDropdown.map((item, i) => (
                      <Link
                        key={i}
                        to={item.path}
                        onClick={() => {
                          setMenuOpen(false);
                          setHelpOpen(false);
                        }}
                        className="block py-1 text-sm text-white/90 hover:text-[#4FC1FF] hover:scale-101"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={index}
                to={link.path ?? '/'}
                onClick={() => setMenuOpen(false)}
                className={`w-full py-2 text-lg border-b border-white/20 transition transform ${
                  isActive
                    ? 'scale-105 bg-white/10 font-semibold'
                    : 'hover:text-[#4FC1FF] hover:scale-105'
                }`}
              >
                {link.label}
              </Link>
            );
          })}

          <div className="flex gap-4 mt-6">
            <FaSearch className="w-5 h-5 cursor-pointer hover:text-[#4FC1FF]" />
            {/* Profile icon goes to login */}
            <FaUserCircle
              className="w-6 h-6 cursor-pointer hover:text-[#4FC1FF]"
              onClick={handleProfileClick}
            />
          </div>
        </div>
      </div>
    </nav>
  );
}

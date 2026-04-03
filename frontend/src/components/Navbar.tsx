import React, { useState, useRef, useEffect } from 'react';
import { FaSearch, FaBars, FaUserCircle, FaTimes } from 'react-icons/fa';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from "../hooks/useAuth";
import { fetchSearchResults, type SearchResult } from '../lib/search.api';

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [error, setError] = useState<string | null>(null);
  
  const dropdownRef = useRef<HTMLDivElement | null>(null);

useEffect(() => {
  const handleClickOutside = (e:MouseEvent) => {
    if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
      setHelpOpen(false);
    }
  };

  document.addEventListener("mousedown", handleClickOutside);
  return () => document.removeEventListener("mousedown", handleClickOutside);
}, []);

  const links = [
    { label: 'Home', path: '/' },
    { label: 'Help' },
    { label: 'Ask a Query', path: '/ask-query' },
    { label: 'About Us', path: '/about' },
  ];

  const helpDropdown = [
    { label: 'Startup Compliance', path: '/startup-compliance' },
    { label: 'Dispute Resolution', path: '/dispute-resolution' },
    { label: 'Civil and Personal Issues', path: '/civil-and-personal-issues' },
    { label: 'Miscellaneous', path: '/miscellaneous-concerns' },
    { label: 'Legal Initiatives', path: '/legal-initiatives' },
  ];

  const { isAuthenticated, loading } = useAuth();

  const handleProfileClick = () => {
    if (loading) return;
    navigate(isAuthenticated ? "/profile" : "/login");
  };

  const handleSearch = async (query: string) => {
    setSearchText(query);

    if (!query.trim()) {
      setResults([]);
      return;
    }

    try {
      setError(null);
      const data = await fetchSearchResults(query);
      setResults(data);
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    }
  };

  return (
    <nav className="w-full bg-transparent py-6 px-6 flex items-center justify-between font-['Kumbh_Sans'] z-50 relative">

      {/* Logo */}
      <Link to="/" className="text-white font-bold text-xl md:text-2xl whitespace-nowrap font-['Kumbh_Sans']">
        Legal Solutions
      </Link>

      {/* Desktop Links */}
      <div className="hidden lg:flex items-center justify-center bg-black/25 backdrop-blur-[58.9px] rounded-full px-20 py-1 gap-12 text-white text-base relative font-['Kumbh_Sans']">
        {links.map((link, index) => {
          const isActive = location.pathname === link.path;
          const isHelp = link.label === 'Help';

          return isHelp ? (
            <div className="relative" key={index} ref={dropdownRef}>
              <button
                onClick={() => setHelpOpen((prev) => !prev)}
                className={`flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm transition-all duration-200 font-['Kumbh_Sans']
                  ${location.pathname.startsWith('/help')
                    ? 'bg-white/10 font-semibold scale-105'
                    : 'hover:bg-white/10 hover:scale-105'
                  }`}
              >
                {link.label}

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className={`w-4 h-4 transition-transform duration-200 ${
                    helpOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Dropdown */}
              <div
                className={`absolute left-0 mt-2 w-56 origin-top rounded-xl backdrop-blur-md 
                bg-black/60 border border-white/10 shadow-xl overflow-hidden
                transition-all duration-200 ease-out font-['Kumbh_Sans']
                ${
                  helpOpen
                    ? "opacity-100 scale-100 translate-y-0"
                    : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
                }`}
              >
                {helpDropdown.map((item, i) => (
                  <Link
                    key={i}
                    to={item.path}
                    onClick={() => setHelpOpen(false)}
                    className="block px-4 py-2.5 text-sm rounded-md text-white/90 
                    hover:bg-white/10 hover:scale-[1.03] transition-all duration-150 font-['Kumbh_Sans']"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <Link
              key={index}
              to={link.path ?? '/'}
              className={`flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm transition-all duration-200 font-['Kumbh_Sans']
                ${
                  isActive
                    ? 'bg-white/10 font-semibold scale-105'
                    : 'hover:bg-white/10 hover:scale-105'
                }`}
            >
              {link.label}
            </Link>
          );
        })}
      </div>

      {/* Right Icons */}
      <div className="flex items-center gap-6 font-['Kumbh_Sans']">
        <div className="hidden md:flex items-center gap-12">

          <div className="relative flex items-center bg-white/10 rounded-full px-3 py-1 backdrop-blur-md font-['Kumbh_Sans']">
            <FaSearch className="text-white/70 mr-2" />

            <input
              type="text"
              value={searchText}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search..."
              className="bg-transparent outline-none text-white placeholder-white/50 w-32 focus:w-48 transition-all duration-300 font-['Kumbh_Sans']"
            />

            {searchText.trim() && (
              <div className="absolute left-0 top-full mt-2 w-64 max-h-40 overflow-y-auto bg-[#426f85]/90 backdrop-blur-md text-white rounded-md shadow-lg z-[999] custom-scroll font-['Kumbh_Sans']">
              
                {results.length > 0 ? (
                  results.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => {
                        setResults([]);
                        navigate(item.route);
                      }}
                      className="px-4 py-2 hover:bg-white/0 cursor-pointer transition font-['Kumbh_Sans']"
                    >
                      {item.title}
                    </div>
                  ))
                ) : (
                  <div className="px-4 py-2 text-gray-300 font-['Kumbh_Sans']">
                    No results found
                  </div>
                )}

              </div>
            )}

            {error && (
              <div className="absolute left-0 top-full mt-2 text-red-400 font-['Kumbh_Sans']">
                {error}
              </div>
            )}
          </div>

          <button
            onClick={handleProfileClick}
            className="p-2 rounded-full 
             backdrop-blur-md bg-white/10 border border-white/20 
             hover:bg-white/20 hover:scale-110 
             transition-all duration-300"
          >
            <FaUserCircle className="w-6 h-6 text-white" />
          </button>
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
        shadow-lg text-white z-[100] transform transition-transform duration-300 font-['Kumbh_Sans'] ${menuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
      >
        <div className="flex justify-end p-4">
          <FaTimes
            className="w-6 h-6 text-white cursor-pointer"
            onClick={() => setMenuOpen(false)}
          />
        </div>

        <div className="flex flex-col items-start gap-4 px-6 font-['Kumbh_Sans']">
          {links.map((link, index) => {
            const isActive = location.pathname === link.path;
            const isHelp = link.label === 'Help';

            return isHelp ? (
              <div key={index} className="w-full">
                <button
                  onClick={() => setHelpOpen((prev) => !prev)}
                  className="w-full text-left py-2 px-2 rounded-lg text-lg transition-all duration-200 flex items-center justify-between font-['Kumbh_Sans']
                  hover:bg-white/10 hover:scale-105"
                >
                  {link.label}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className={`w-5 h-5 ml-2 transform transition-transform duration-200 ${helpOpen ? 'rotate-180' : ''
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
                  <div className="ml-4 mt-1 font-['Kumbh_Sans']">
                    {helpDropdown.map((item, i) => (
                      <Link
                        key={i}
                        to={item.path}
                        onClick={() => {
                          setMenuOpen(false);
                          setHelpOpen(false);
                        }}
                        className="block py-1 text-sm text-white/90 hover:bg-white/10 hover:scale-105 transition-all duration-150 font-['Kumbh_Sans']"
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
                className={`w-full py-2 px-2 rounded-lg text-lg transition-all duration-200 font-['Kumbh_Sans'] ${
                  isActive
                    ? 'bg-white/10 font-semibold scale-105'
                    : 'hover:bg-white/10 hover:scale-105'
                }`}
              >
                {link.label}
              </Link>
            );
          })}

          <div className="flex gap-4 mt-6">
            <FaSearch className="w-5 h-5 cursor-pointer hover:text-[#4FC1FF]" />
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
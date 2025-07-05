import React, { useState } from 'react';
import { FaSearch, FaBars, FaUserCircle, FaTimes } from 'react-icons/fa';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const links = [
    { label: 'Home', path: '/' },
    { label: 'Help', path: '/help' },
    { label: 'Ask a Query', path: '/ask-query' },
    { label: 'Contact Us', path: '/contact-us' },
  ];
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="w-full bg-transparent py-4 px-6 flex items-center justify-between font-['Segoe_UI'] z-50 relative">
      {/* Logo */}
    <Link to="/" className="text-white font-bold text-xl md:text-2xl whitespace-nowrap">
           Legal Solutions
    </Link>


      {/* Desktop Navigation */}
      <div className="hidden lg:flex items-center justify-center bg-gradient-to-r from-[#166e6c] to-[#166d6b] backdrop-blur-lg rounded-full px-20 py-1 gap-6 text-white text-base ">
        {links.map((link, index) => (
          <Link
            key={index}
            to={link.path}
            className="hover:bg-teal-900/30 rounded-md px-3 py-1 transition-colors hover:scale-103"
          >
            {link.label}
          </Link>
        ))}
      </div>

      {/* Right Side Icons */}
      <div className="flex items-center gap-6">
        <div className="hidden md:flex items-center gap-6">
          <FaSearch className="w-5 h-5 text-white hover:text-teal-200 cursor-pointer" />
          <FaUserCircle className="w-6 h-6 text-white hover:text-teal-200 cursor-pointer" />
        </div>

        {/* Hamburger */}
        <div className="md:hidden">
          <FaBars
            className="w-6 h-6 text-white cursor-pointer"
            onClick={() => setMenuOpen(true)}
          />
        </div>
      </div>

      {/* Mobile Side Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-[75%] sm:w-[60%] bg-gradient-to-b from-[#1A2C38] via-[#203B4C] to-[#2E5F65] shadow-lg text-white z-[100] transform transition-transform duration-300 ${
          menuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Close Button */}
        <div className="flex justify-end p-4">
          <FaTimes
            className="w-6 h-6 text-white cursor-pointer"
            onClick={() => setMenuOpen(false)}
          />
        </div>

        {/* Menu Links */}
        <div className="flex flex-col items-start gap-4 px-6">
          {links.map((link, index) => (
            <Link
              key={index}
              to={link.path}
              className="w-full py-2 text-lg border-b border-white/20 hover:text-teal-100 transition"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}

          {/* Mobile Icons */}
          <div className="flex gap-4 mt-6">
            <FaSearch className="w-5 h-5 cursor-pointer hover:text-teal-200" />
            <FaUserCircle className="w-6 h-6 cursor-pointer hover:text-teal-200" />
          </div>
        </div>
      </div>
    </nav>
  );
}

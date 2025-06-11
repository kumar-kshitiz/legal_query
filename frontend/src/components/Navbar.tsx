import React from 'react';
import { FaSearch, FaBars, FaUserCircle } from 'react-icons/fa';

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-1 shadow-md ">
      <div className="text-lg font-bold text-white">Legal Solutions</div>
      
      <div className="hidden md:flex flex-1 justify-center items-center space-x-4 text-white p-4">
        <div  className="bg-[#D9D9D9]/20 backdrop-blur-118 rounded-lg space-x-8 py-2 px-3 ">
        <a 
          href="#" 
          className="px-2 py-2 rounded-md hover:bg-teal-700/30 hover:text-white transition-colors duration-200"
        >
          Home
        </a>
        <a
          href="#" 
          className="px-2 py-2 rounded-md hover:bg-teal-700/50 hover:text-white transition-colors duration-200"
        >
          Help
        </a>
        <a 
          href="#" 
          className="px-2 py-2 rounded-md hover:bg-teal-700/50 hover:text-white transition-colors duration-200"
        >
          Ask a Query
        </a>
        <a 
          href="#" 
          className="px-2 py-2 rounded-md hover:bg-teal-700/50 hover:text-white transition-colors duration-200"
        >
          Contact Us
        </a>
        </div>
      </div>
      
      <div className="flex items-center space-x-6">
        <div className="hidden md:flex items-center space-x-9">
          <FaSearch className="w-5 h-5 text-white cursor-pointer hover:text-teal-200 transition-colors duration-200" />
          <FaUserCircle className="w-6 h-6 text-white cursor-pointer hover:text-teal-200 transition-colors duration-200" />
        </div>
        <FaBars className="md:hidden w-6 h-6 text-white cursor-pointer hover:text-teal-200 transition-colors duration-200" />
      </div>
    </nav>
  );
}
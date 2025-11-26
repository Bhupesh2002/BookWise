import React from "react";
import { Link } from "react-router-dom";
import { FaBookOpen } from 'react-icons/fa';


const NavBar = () => {
  return (
    <nav className="w-full bg-white/80 backdrop-blur-md text-black p-4 shadow">
      <div className="w-full flex justify-between items-center">
        <h1 style={{ fontFamily: "'Montserrat', sans-serif" }} 
        className="text-2xl font-bold flex items-center gap-2">
          <FaBookOpen className="text-blue-500" />
          <Link to="/">BookWise</Link>
        </h1>
        <div className="flex space-x-10 text-sm font-medium">
          <Link to="/" className="mt-1 hover:text-blue-500 transition">Home</Link>
          <Link to="/catalog" className="mt-1 hover:text-blue-500 transition">Catalog</Link>
          <Link to="/register" className="mt-1 hover:text-blue-500 transition">Register</Link>
          <Link to="/login" className="px-3 py-1 border border-black rounded hover:bg-black 
          hover:text-white transition-all duration-1000">Sign In</Link>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;

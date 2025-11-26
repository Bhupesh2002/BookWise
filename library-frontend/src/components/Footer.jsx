import React from "react";
import { Facebook, Instagram, Twitter, Github, BookOpen } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const Footer = () => {

  const navigate = useNavigate();

  return (
    <footer className="bg-gray-100 text-gray-700 py-10 mt-20 border-t border-gray-300">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <BookOpen className="text-blue-600" size={28} />
            <h2 className="text-xl font-bold text-gray-800">BookWise</h2>
          </div>
          <p className="text-gray-600 text-sm">
            Your digital library to explore books, authors, and more.
          </p>
        </div>
        <div>
          <h3 className="text-gray-900 text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-gray-600">
            <li>
              <Link to="/" className="hover:text-blue-600 transition-colors duration-200">
                Home
              </Link>
            </li>
            <li>
              <button onClick={() => navigate("/", { state: { scrollTo: "featured-books" } })}
                className="hover:text-blue-600 transition">
                Categories
              </button>
            </li>
            <li>
              <button onClick={() => navigate("/", { state: { scrollTo: "newArrivals" } })}
                className="hover:text-blue-600 transition">
                New Arrivals
              </button>
            </li>
            <li>
              <Link to="/account" className="hover:text-blue-600 transition-colors duration-200">
                My Account
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-gray-900 text-lg font-semibold mb-3">Follow Us</h3>
          <div className="flex gap-4 text-gray-600">
            <Facebook className="hover:text-blue-600 cursor-pointer" size={22} />
            <Instagram className="hover:text-blue-600 cursor-pointer" size={22} />
            <Twitter className="hover:text-blue-600 cursor-pointer" size={22} />
            <Github className="hover:text-blue-600 cursor-pointer" size={22} />
          </div>
        </div>
      </div>
      <div className="mt-10 pt-4 text-center text-gray-500 text-sm border-t border-gray-300">
        © {new Date().getFullYear()} BookWise — All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;

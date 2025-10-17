import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react"; // lightweight icon library

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 fixed w-full z-50 shadow-md">
      {/* Container */}
      <div className="flex justify-between items-center px-5 sm:px-8 md:px-10 py-4">
        {/* Logo */}
        <div>
          <h1 className="text-white font-bold text-lg sm:text-xl md:text-2xl italic tracking-wide">
            AROOBA RAZA TECHNICAL
          </h1>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-x-10 lg:gap-x-16 text-white italic font-medium">
          <Link
            to="/"
            className="hover:text-yellow-300 transition duration-200"
          >
            Home
          </Link>
          <Link
            to="/about"
            className="hover:text-yellow-300 transition duration-200"
          >
            About Us
          </Link>
          <Link
            to="/gallery"
            className="hover:text-yellow-300 transition duration-200"
          >
            Image Gallery
          </Link>
          <Link
            to="/service"
            className="hover:text-yellow-300 transition duration-200"
          >
            Services
          </Link>
          <Link
            to="/team"
            className="hover:text-yellow-300 transition duration-200"
          >
            Our Team
          </Link>
          <Link
            to="/contact"
            className="hover:text-yellow-300 transition duration-200"
          >
            Contact Us
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 flex flex-col items-center text-white italic font-medium space-y-4 py-6 transition-all duration-300">
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="hover:text-yellow-300"
          >
            Home
          </Link>
          <Link
            to="/about"
            onClick={() => setIsOpen(false)}
            className="hover:text-yellow-300"
          >
            About Us
          </Link>
          <Link
            to="/gallery"
            onClick={() => setIsOpen(false)}
            className="hover:text-yellow-300"
          >
            Image Gallery
          </Link>
          <Link
            to="/service"
            onClick={() => setIsOpen(false)}
            className="hover:text-yellow-300"
          >
            Services
          </Link>
          <Link
            to="/team"
            onClick={() => setIsOpen(false)}
            className="hover:text-yellow-300"
          >
            Our Team
          </Link>
          <Link
            to="/contact"
            onClick={() => setIsOpen(false)}
            className="hover:text-yellow-300"
          >
            Contact Us
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

import { useState } from "react";
import { Menu, X, Paintbrush, User } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Gallery", path: "/gallery" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="bg-gradient-to-r from-indigo-600 via-pink-500 to-yellow-400 shadow-lg fixed w-full z-50">
      <div className="container mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex flex-col items-start">
          <div className="flex items-center space-x-2">
            <Paintbrush className="text-white drop-shadow-md" size={30} />
            <span className="text-2xl font-extrabold text-white">
              Tip-Top Paintings
            </span>
          </div>
          <span className="text-sm italic text-yellow-100">
            A work of colors on houses
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-6">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `relative transition duration-300 ${
                  isActive
                    ? "text-yellow-200 font-bold"
                    : "text-white hover:text-yellow-200"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* New Feature / User */}
        <div className="hidden md:flex items-center space-x-4">
          {/* Book Estimate Button */}
          <Link
            to="/contact"
            className="bg-white text-indigo-700 font-semibold px-4 py-2 rounded-full shadow-md hover:bg-yellow-200 transition"
          >
            Book Estimate
          </Link>

          {/* Optional: User Avatar Dropdown */}
          <div className="relative group">
            <button className="bg-white p-2 rounded-full shadow-md hover:bg-yellow-200 transition">
              <User size={20} className="text-indigo-700" />
            </button>
            <div className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-all">
              <Link
                to="/profile"
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
              >
                Profile
              </Link>
              <Link
                to="/logout"
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
              >
                Logout
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gradient-to-r from-indigo-600 via-pink-500 to-yellow-400 shadow-md">
          <div className="flex flex-col items-center space-y-4 py-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `text-white hover:text-yellow-200 ${
                    isActive ? "font-bold text-yellow-200" : ""
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            {/* Mobile Book Estimate */}
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="bg-white text-indigo-700 font-semibold px-4 py-2 rounded-full shadow-md hover:bg-yellow-200 transition"
            >
              Book Estimate
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

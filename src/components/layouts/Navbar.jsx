import { useState } from "react";
import { Link, useLocation } from "react-router";
import { NAV_LINKS } from "../../data";
import { FaBars, FaTimes, FaUserLock } from "react-icons/fa";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = NAV_LINKS.filter((link) => link.href !== "https://nexxmulti.com/default.aspx");
  const loginLink = NAV_LINKS.find((link) => link.href === "https://nexxmulti.com/default.aspx") || {
    name: "Login",
    href: "https://nexxmulti.com/default.aspx",
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* LHS: Header Logo */}
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform">
              <img
                src="/icon.png"
                alt="Nexxuz Brand Logo"
                className="w-full h-full rounded-full"
                onError={(e) => {
                  e.target.style.display = "none";
                }}
              />
            </div>
            <div>
              <span className="text-xl font-header font-black tracking-wider text-nexxuz-green-900 block leading-none">
                NEXXUZ
              </span>
              <span className="text-[10px] font-header tracking-widest text-nexxuz-gold-600 uppercase font-bold">
                Multinational Ltd.
              </span>
            </div>
          </Link>

          {/* MIDDLE: Centered Navigation Links */}
          <div className="hidden md:flex flex-1 justify-center items-center space-x-8 px-6">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.href;
              return (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`font-header text-sm font-semibold transition-colors ${
                    isActive
                      ? "text-nexxuz-green-900 border-b-2 border-nexxuz-gold-500 pb-1"
                      : "text-slate-600 hover:text-nexxuz-green-900"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* RHS: Dedicated Login CTA Button */}
          <div className="hidden md:flex items-center shrink-0">
            <Link
              to={loginLink.href}
              className="flex items-center gap-2 bg-nexxuz-green-900 hover:bg-nexxuz-green-950 text-white font-header text-sm font-semibold px-5 py-2.5 rounded-lg shadow-sm transition-all hover:shadow-md"
            >
              <FaUserLock className="text-nexxuz-gold-400" />
              {loginLink.name}
            </Link>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-2xl text-nexxuz-green-900 p-2 focus:outline-none"
            aria-label="Toggle Navigation"
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              onClick={() => setIsOpen(false)}
              className="block font-header text-slate-700 hover:text-nexxuz-green-900 font-semibold text-base py-1"
            >
              {link.name}
            </Link>
          ))}

          <Link
            to={loginLink.href}
            onClick={() => setIsOpen(false)}
            className="flex items-center justify-center gap-2 bg-nexxuz-green-900 text-white font-header text-sm font-semibold px-5 py-2.5 rounded-lg shadow-xs mt-3"
          >
            <FaUserLock className="text-nexxuz-gold-400" />
            {loginLink.name}
          </Link>
        </div>
      )}
    </nav>
  );
}

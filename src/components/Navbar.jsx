import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

// Fixed this import line from "/h2" to "/hi2"
import {
  HiBars3,
  HiXMark,
} from "react-icons/hi2"; 
import { FaBriefcaseMedical } from "react-icons/fa";
import { LuMapPinCheckInside } from "react-icons/lu";
import { IoIosCall } from "react-icons/io";
import { CgMail } from "react-icons/cg";
import { CiSearch } from "react-icons/ci";
import { IoPersonOutline } from "react-icons/io5";
import { CiShoppingCart } from "react-icons/ci";

const Navbar = () => {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { cartCount } = useCart();

  useEffect(() => {
    if (mobileMenu) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [mobileMenu]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuLinks = [
    { path: "/", label: "Home", type: "text" },
    { path: "/about", label: "About", type: "text" },
    { path: "/products", label: "Products", type: "text" },
    { path: "/categories", label: "Categories", type: "text" },
    { path: "/contact", label: "Contact", type: "text" },
    { path: "/track-order", label: "Track Order", type: "text" },
    { path: "/help-support", label: "Help & Support", type: "text" },
    { path: "/login", label: "Login", type: "icon", icon: <IoPersonOutline size={22} /> },
    { path: "/cart", label: "Cart", type: "icon", icon: <CiShoppingCart size={22} /> },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-lg" : "bg-white"
      }`}
    >
      {/* Topbar */}
      <div
        className={`bg-[#10703F] text-slate-300 text-xs transition-all duration-300 overflow-hidden ${
          scrolled ? "h-0 opacity-0" : "h-10 border-b border-slate-800 flex items-center"
        }`}
      >
        <div className="max-w-7xl mx-auto w-full px-4 lg:px-6 flex items-center justify-between h-10">
          {/* Left Side */}
          <div className="hidden md:flex items-center gap-6 text-white text-xs">
            <div className="flex items-center gap-2">
              <LuMapPinCheckInside className="text-lg" />
              <span>Delivery within 5 KM in 1 Hour</span>
            </div>
            <div className="flex items-center gap-2">
              <IoIosCall className="text-lg" />
              <span>+91 8423193193</span>
            </div>
            <div className="flex items-center gap-2">
              <CgMail className="text-lg" />
              <span>deepakn7267@gmail.com</span>
            </div>
          </div>

          {/* Mobile Left Side */}
          <div className="md:hidden flex items-center justify-center w-full text-white text-xs">
            <div className="flex items-center gap-2">
              <LuMapPinCheckInside className="text-lg" />
              <span>Delivery within 5 KM in 1 Hour</span>
            </div>
          </div>

          {/* Right Side */}
          <div className="hidden md:flex items-center gap-5 text-white text-sm font-medium">
            <NavLink
              to="/track-order"
              className={({ isActive }) =>
                isActive ? "font-semibold" : "hover:text-gray-200 transition-colors"
              }
            >
              Track Order
            </NavLink>
            <span>|</span>
            <NavLink
              to="/help-support"
              className={({ isActive }) =>
                isActive ? "font-semibold" : "hover:text-gray-200 transition-colors"
              }
            >
              Help & Support
            </NavLink>
          </div>
        </div>
      </div>

      {/* Main Menu Navbar Container */}
      <div className="max-w-7xl mx-auto py-4 md:py-5 px-4 lg:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <NavLink
            to="/"
            onClick={() => setMobileMenu(false)}
            className="flex items-center gap-3"
          >
            <FaBriefcaseMedical className="text-3xl md:text-4xl text-[#10703F]" />
            <div>
              <h2 className="text-lg md:text-xl font-bold text-[#10703F]">MediQuick</h2>
              <p className="text-[10px] md:text-xs text-gray-500">Online Medicine Delivery</p>
            </div>
          </NavLink>

          {/* Desktop Search Bar */}
          <div className="hidden md:flex items-center h-10 w-full max-w-xl border border-gray-300 rounded-2xl overflow-hidden">
            <input
              type="text"
              placeholder="Search Medicines and More..."
              className="flex-1 h-full px-4 outline-none text-sm"
            />
            <button className="flex items-center justify-center w-10 h-full bg-[#10703F] text-white hover:bg-green-700 transition">
              <CiSearch size={22} />
            </button>
          </div>

          {/* Desktop Menu Accounts */}
          <div className="hidden lg:flex items-center gap-8">
            <NavLink to="/login" className="flex items-center gap-3 text-gray-700 hover:text-[#10703F]">
              <IoPersonOutline size={22} />
              Login
            </NavLink>
            <NavLink to="/cart" className="relative flex items-center gap-3 text-gray-700 hover:text-[#10703F]">
              <span className="relative">
                <CiShoppingCart size={22} />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 w-4 h-4 bg-[#10703F] text-white text-[9px] font-extrabold rounded-full flex items-center justify-center">
                    {cartCount > 99 ? "99+" : cartCount}
                  </span>
                )}
              </span>
              Cart
            </NavLink>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            className="lg:hidden text-3xl text-gray-800 cursor-pointer z-50 focus:outline-none"
            onClick={() => setMobileMenu(!mobileMenu)}
          >
            {mobileMenu ? <HiXMark /> : <HiBars3 />}
          </button>
        </div>

        {/* Mobile Search Bar */}
        <div className="md:hidden mt-2 mb-1">
          <div className="flex items-center h-10 w-full border border-gray-300 rounded-xl overflow-hidden shadow-sm">
            <input
              type="text"
              placeholder="Search Medicines and More..."
              className="flex-1 h-full px-3 outline-none text-sm"
            />
            <button className="flex items-center justify-center w-10 h-full bg-[#10703F] text-white">
              <CiSearch size={20} />
            </button>
          </div>
        </div>

        {/* Desktop Navbar Links List */}
        <div className="hidden lg:flex items-center justify-center gap-10 mt-6">
          {menuLinks.slice(0, 6).map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `pb-1 border-b-2 transition-all duration-300 ${
                  isActive
                    ? "text-[#10703F] border-[#10703F] rounded-xl font-medium"
                    : "text-black border-transparent hover:text-[#10703F] hover:border-[#10703F] rounded-xl"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Animated Mobile Side Panel Drawer */}
        <div
          className={`lg:hidden fixed left-0 w-full bg-white shadow-xl z-40 transition-transform duration-300 ease-in-out transform ${
            mobileMenu ? "translate-x-0" : "translate-x-full"
          } overflow-y-auto py-4 flex flex-col gap-1 ${
            scrolled 
              ? "top-[116px] h-[calc(100vh-116px)]" 
              : "top-[156px] h-[calc(100vh-156px)]"
          }`}
        >
          {menuLinks.map((link, index) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenu(false)}
              style={{
                transitionDelay: mobileMenu ? `${index * 40}ms` : "0ms",
              }}
              className={({ isActive }) =>
                `flex items-center gap-3 px-6 py-3 border-l-4 text-base font-medium transition-all duration-300 transform ${
                  mobileMenu ? "translate-x-0 opacity-100" : "translate-x-10 opacity-0"
                } ${
                  isActive
                    ? "text-[#10703F] border-[#10703F] bg-green-50"
                    : "text-gray-700 border-transparent hover:bg-gray-50 hover:text-[#10703F]"
                }`
              }
            >
              {link.type === "icon" && link.icon}
              <span>{link.label}</span>
            </NavLink>
          ))}
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
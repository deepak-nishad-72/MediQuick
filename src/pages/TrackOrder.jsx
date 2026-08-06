import React, { useState } from "react";
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import toast, { Toaster } from "react-hot-toast";
import {
  FaSearch,
  FaCheckCircle,
  FaBoxOpen,
  FaTruck,
  FaHome,
  FaArrowLeft,
  FaShoppingBag,
} from "react-icons/fa";

import trackBannerImg from "../assets/track_banner.png";
import item1Img from "../assets/item1.png";
import item2Img from "../assets/item2.png";

const TrackOrder = () => {
  const [searchOrderId, setSearchOrderId] = useState("#54654659");
  const [activeOrderId, setActiveOrderId] = useState("#54654659");

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchOrderId.trim()) {
      toast.error("Please enter a valid Order ID");
      return;
    }
    setActiveOrderId(searchOrderId.trim());
    toast.success(`Tracking details updated for ${searchOrderId.trim()}`);
  };

  const trackingSteps = [
    {
      step: 1,
      title: "Order Placed",
      date: "Aug 5, 2026",
      status: "completed",
      icon: FaCheckCircle,
    },
    {
      step: 2,
      title: "Order Packed",
      date: "Aug 6, 2026",
      status: "completed",
      icon: FaBoxOpen,
    },
    {
      step: 3,
      title: "In Transit",
      date: "Aug 8, 2026",
      status: "completed",
      icon: FaTruck,
    },
    {
      step: 4,
      title: "Order Delivered",
      date: "Aug 10, 2026",
      status: "completed",
      icon: FaHome,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800 font-sans">
      <Toaster position="top-right" />
      <Navbar />

      {/* Hero Banner Section */}
      <div className="relative pt-[140px] md:pt-[180px] lg:pt-[200px]">
        <div
          className="relative w-full h-64 md:h-80 lg:h-96 bg-cover bg-center flex flex-col items-center justify-center text-white"
          style={{ backgroundImage: `url(${trackBannerImg})` }}
        >
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-slate-900/60 backdrop-brightness-90"></div>

          {/* Banner Text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 text-center px-4"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight drop-shadow-md">
              Order Track
            </h1>
            <p className="mt-3 text-base md:text-lg font-medium text-gray-200 tracking-wide drop-shadow">
              Track Order / Home
            </p>
          </motion.div>
        </div>
      </div>

      {/* Main Content Container */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 w-full">
        {/* Main Title & Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
            Order Track
          </h2>
          <p className="text-gray-600 italic text-base md:text-lg leading-relaxed">
            Order track is a service provided by companies to allow customers and location of their purchases from the time they are placed until they are delivered
          </p>
        </motion.div>

        {/* Order Details Header & Search Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <h3 className="text-xl md:text-2xl font-bold text-slate-900">
            Order Details :-
          </h3>

          {/* Search Input & Button */}
          <form onSubmit={handleSearch} className="flex items-center gap-3 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-64">
              <input
                type="text"
                value={searchOrderId}
                onChange={(e) => setSearchOrderId(e.target.value)}
                placeholder="Enter Order ID..."
                className="w-full border-2 border-gray-300 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-green-600 transition"
              />
            </div>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="bg-[#b2d89c] hover:bg-[#9ecc89] text-slate-900 font-bold text-base px-6 py-2.5 rounded-xl shadow-sm transition cursor-pointer flex items-center gap-2 whitespace-nowrap"
            >
              <FaSearch className="text-sm" />
              <span>Track Order</span>
            </motion.button>
          </form>
        </div>

        {/* Order Summary Grid Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="border-2 border-gray-200 rounded-2xl p-5 md:p-6 mb-12 shadow-sm bg-white"
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 text-center divide-y sm:divide-y-0 sm:divide-x divide-gray-200">
            {/* Order Number */}
            <div className="pt-2 sm:pt-0 px-2">
              <p className="text-xs md:text-sm font-semibold text-gray-500 mb-1">
                Order Number
              </p>
              <p className="text-base md:text-lg font-bold text-slate-900">
                {activeOrderId}
              </p>
            </div>

            {/* Order Placed */}
            <div className="pt-4 sm:pt-0 px-2">
              <p className="text-xs md:text-sm font-semibold text-gray-500 mb-1">
                Order Placed
              </p>
              <p className="text-base md:text-lg font-bold text-slate-900">
                Aug 5, 2026
              </p>
            </div>

            {/* Order Delivered */}
            <div className="pt-4 sm:pt-0 px-2">
              <p className="text-xs md:text-sm font-semibold text-gray-500 mb-1">
                Order Delivered
              </p>
              <p className="text-base md:text-lg font-bold text-slate-900">
                Aug 10, 2026
              </p>
            </div>

            {/* No of Items */}
            <div className="pt-4 sm:pt-0 px-2">
              <p className="text-xs md:text-sm font-semibold text-gray-500 mb-1">
                No of Items
              </p>
              <p className="text-base md:text-lg font-bold text-slate-900">
                2 items
              </p>
            </div>

            {/* Status */}
            <div className="pt-4 sm:pt-0 px-2 flex flex-col items-center justify-center col-span-2 sm:col-span-1">
              <p className="text-xs md:text-sm font-semibold text-gray-500 mb-1">
                Status
              </p>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-emerald-800 bg-emerald-100 border border-emerald-300">
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
                Delivered
              </span>
            </div>
          </div>
        </motion.div>

        {/* Order Tracking Progress Bar Section */}
        <div className="mb-14">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-2">
            <h3 className="text-xl md:text-2xl font-bold text-slate-900">
              Order Tracking
            </h3>
            <span className="text-base md:text-lg font-semibold text-gray-600">
              order ID: <span className="font-bold text-slate-900">{activeOrderId}</span>
            </span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="border-2 border-gray-200 rounded-2xl p-6 md:p-10 bg-white shadow-sm"
          >
            <div className="relative">
              {/* Connecting Progress Line */}
              <div className="hidden sm:block absolute top-6 left-12 right-12 h-1 bg-gradient-to-r from-indigo-500 via-indigo-600 to-indigo-500 z-0"></div>

              {/* Steps Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-8 relative z-10">
                {trackingSteps.map((step) => (
                  <div key={step.step} className="flex flex-col items-center text-center">
                    {/* Circle Badge */}
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="w-12 h-12 rounded-full bg-[#545bf2] text-white font-extrabold text-lg flex items-center justify-center shadow-lg mb-3 border-4 border-white"
                    >
                      {step.step}
                    </motion.div>

                    {/* Step Title */}
                    <h4 className="font-bold text-slate-900 text-sm md:text-base mb-1">
                      {step.title}
                    </h4>

                    {/* Step Date */}
                    <p className="text-xs md:text-sm text-indigo-700 font-semibold">
                      {step.date}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Items from the order Section */}
        <div>
          <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-6">
            Items from the order:-
          </h3>

          <div className="border-2 border-gray-200 rounded-2xl overflow-hidden shadow-sm bg-white">
            {/* Table Header */}
            <div className="bg-gray-100 px-6 py-4 border-b border-gray-200 hidden sm:grid sm:grid-cols-12 text-sm font-bold text-gray-700">
              <div className="sm:col-span-5">Product</div>
              <div className="sm:col-span-3 text-center">MG</div>
              <div className="sm:col-span-2 text-center">Quantity</div>
              <div className="sm:col-span-2 text-right">Price</div>
            </div>

            {/* Table Rows */}
            <div className="divide-y divide-gray-200">
              {/* Product 1 */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
                className="p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center hover:bg-slate-50/50 transition"
              >
                {/* Product Image & Info */}
                <div className="sm:col-span-5 flex items-center gap-4">
                  <div className="w-20 h-20 border-2 border-gray-200 rounded-xl overflow-hidden flex-shrink-0 bg-gray-50 p-1">
                    <img
                      src={item1Img}
                      alt="Digital Thermometer & Pills"
                      className="w-full h-full object-cover rounded-lg"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-base">
                      Digital Thermometer & Medicine Kit
                    </h4>
                    <p className="text-xs text-gray-500 mt-1">
                      Healthcare & Diagnostics
                    </p>
                  </div>
                </div>

                {/* MG */}
                <div className="sm:col-span-3 sm:text-center text-sm font-semibold text-gray-700">
                  <span className="sm:hidden text-xs text-gray-500 mr-2">MG:</span>
                  500 MG
                </div>

                {/* Static Quantity Display (matching reference image: • 02 +) */}
                <div className="sm:col-span-2 flex items-center sm:justify-center text-sm font-semibold text-slate-900">
                  <span className="sm:hidden text-xs text-gray-500 mr-2">Qty:</span>
                  <span>• 02 +</span>
                </div>

                {/* Price */}
                <div className="sm:col-span-2 sm:text-right text-base font-extrabold text-slate-900">
                  <span className="sm:hidden text-xs text-gray-500 mr-2">Price:</span>
                  500 $
                </div>
              </motion.div>

              {/* Product 2 */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center hover:bg-slate-50/50 transition"
              >
                {/* Product Image & Info */}
                <div className="sm:col-span-5 flex items-center gap-4">
                  <div className="w-20 h-20 border-2 border-gray-200 rounded-xl overflow-hidden flex-shrink-0 bg-gray-50 p-1">
                    <img
                      src={item2Img}
                      alt="Syrup & Medicine Bottles"
                      className="w-full h-full object-cover rounded-lg"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-base">
                      Healthcare Syrup & Tincture Set
                    </h4>
                    <p className="text-xs text-gray-500 mt-1">
                      Liquid Supplements
                    </p>
                  </div>
                </div>

                {/* MG */}
                <div className="sm:col-span-3 sm:text-center text-sm font-semibold text-gray-700">
                  <span className="sm:hidden text-xs text-gray-500 mr-2">MG:</span>
                  455 MG
                </div>

                {/* Static Quantity Display (matching reference image: • 02 +) */}
                <div className="sm:col-span-2 flex items-center sm:justify-center text-sm font-semibold text-slate-900">
                  <span className="sm:hidden text-xs text-gray-500 mr-2">Qty:</span>
                  <span>• 02 +</span>
                </div>

                {/* Price */}
                <div className="sm:col-span-2 sm:text-right text-base font-extrabold text-slate-900">
                  <span className="sm:hidden text-xs text-gray-500 mr-2">Price:</span>
                  100 $
                </div>
              </motion.div>
            </div>
          </div>

          {/* Back to Shop Products Button */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="mt-10 flex justify-center sm:justify-start"
          >
            <NavLink
              to="/products"
              className="inline-flex items-center gap-3 bg-[#10703F] hover:bg-[#0b502d] text-white font-bold text-base px-8 py-3.5 rounded-2xl shadow-md transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <FaArrowLeft className="text-sm" />
              <span>Back to Shop Products</span>
            </NavLink>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default TrackOrder;

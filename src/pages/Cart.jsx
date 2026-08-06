import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NavLink } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import toast from "react-hot-toast";
import { useCart } from "../context/CartContext";
import {
  FaTrash,
  FaMinus,
  FaPlus,
  FaArrowLeft,
  FaLock,
  FaShieldAlt,
  FaTruck,
  FaTag,
  FaShoppingBag,
  FaCheckCircle,
} from "react-icons/fa";

import cartBannerImg from "../assets/cart_banner.png";

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, clearCart } = useCart();

  const [promoCode, setPromoCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [isPromoApplied, setIsPromoApplied] = useState(false);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (!promoCode.trim()) {
      toast.error("Please enter a promo code");
      return;
    }
    if (promoCode.trim().toUpperCase() === "MEDISAVE20") {
      setAppliedDiscount(200);
      setIsPromoApplied(true);
      toast.success("Promo code MEDISAVE20 applied! Saved ₹200");
    } else {
      toast.error("Invalid promo code. Try 'MEDISAVE20'");
    }
  };

  // Calculations
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const tax = Math.round(subtotal * 0.05);
  const deliveryFee = subtotal > 400 || subtotal === 0 ? 0 : 40;
  const total = Math.max(0, subtotal + tax + deliveryFee - appliedDiscount);

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      toast.error("Your cart is empty!");
      return;
    }
    toast.success("Proceeding to secure checkout...");
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 font-sans">
      <Navbar />

      {/* Hero Banner Section */}
      <div className="relative pt-[140px] md:pt-[180px] lg:pt-[200px]">
        <div
          className="relative w-full h-64 md:h-80 lg:h-96 bg-cover bg-center flex flex-col items-center justify-center text-white"
          style={{ backgroundImage: `url(${cartBannerImg})` }}
        >
          <div className="absolute inset-0 bg-slate-900/65 backdrop-brightness-90"></div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 text-center px-4"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight drop-shadow-md">
              Shopping Cart
            </h1>
            <p className="mt-3 text-base md:text-lg font-medium text-gray-200 tracking-wide drop-shadow">
              Cart / Home
            </p>
          </motion.div>
        </div>
      </div>

      {/* Main Cart Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 w-full flex-1">
        {cartItems.length === 0 ? (
          /* Empty Cart */
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl p-12 text-center max-w-lg mx-auto shadow-sm border border-gray-200 my-8"
          >
            <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto text-[#10703F] text-4xl mb-4">
              <FaShoppingBag />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">
              Your Cart is Empty
            </h2>
            <p className="text-gray-500 text-sm mb-6">
              Looks like you haven't added any medicines or wellness products yet.
            </p>
            <NavLink
              to="/products"
              className="inline-flex items-center gap-2 bg-[#10703F] hover:bg-[#0b502d] text-white font-bold px-6 py-3 rounded-xl transition shadow-md"
            >
              <FaArrowLeft className="text-xs" />
              <span>Browse Medicines</span>
            </NavLink>
          </motion.div>
        ) : (
          /* 2-Column Layout */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

            {/* Left — Cart Items */}
            <div className="lg:col-span-8 space-y-6">

              {/* Header row */}
              <div className="flex items-center justify-between bg-white px-6 py-4 rounded-2xl border border-gray-200 shadow-xs">
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  Items in your Cart
                  <span className="text-xs bg-green-100 text-[#10703F] font-extrabold px-2.5 py-0.5 rounded-full">
                    {cartItems.length}
                  </span>
                </h2>
                <button
                  onClick={clearCart}
                  className="text-xs font-semibold text-red-600 hover:text-red-800 transition flex items-center gap-1 cursor-pointer"
                >
                  <FaTrash className="text-xs" />
                  Clear Cart
                </button>
              </div>

              {/* Items list */}
              <AnimatePresence>
                {cartItems.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -60, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white rounded-2xl p-4 sm:p-6 border border-gray-200 shadow-xs hover:shadow-sm transition flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                  >
                    {/* Image + Title */}
                    <div className="flex items-center gap-4 flex-1 min-w-0">
                      <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl border border-gray-200 overflow-hidden bg-gray-50 flex-shrink-0 p-1">
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover rounded-lg"
                          />
                        ) : (
                          <div className="w-full h-full bg-green-50 rounded-lg flex items-center justify-center text-[#10703F] text-2xl">
                            💊
                          </div>
                        )}
                      </div>
                      <div className="min-w-0">
                        <span className="text-[10px] uppercase tracking-wider font-bold text-green-700">
                          {item.company}
                        </span>
                        <h3 className="font-bold text-slate-900 text-base sm:text-lg line-clamp-2 leading-snug">
                          {item.name}
                        </h3>
                        <div className="flex items-center gap-2 mt-1 flex-wrap">
                          {item.mg && (
                            <span className="text-xs text-gray-500 font-medium">{item.mg}</span>
                          )}
                          {item.rxRequired && (
                            <span className="text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200 px-2 py-0.5 rounded-full">
                              Rx Required
                            </span>
                          )}
                        </div>
                        <p className="text-sm font-extrabold text-[#10703F] mt-1 sm:hidden">
                          ₹{item.price}
                        </p>
                      </div>
                    </div>

                    {/* Controls */}
                    <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto border-t sm:border-t-0 pt-3 sm:pt-0 border-gray-100">
                      {/* Qty stepper */}
                      <div className="flex items-center gap-2 bg-slate-100 rounded-xl p-1 border border-gray-200">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="w-8 h-8 rounded-lg bg-white shadow-xs flex items-center justify-center text-gray-700 hover:bg-gray-200 transition text-xs cursor-pointer"
                        >
                          <FaMinus />
                        </button>
                        <span className="w-8 text-center font-bold text-sm text-slate-900">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-8 h-8 rounded-lg bg-white shadow-xs flex items-center justify-center text-gray-700 hover:bg-gray-200 transition text-xs cursor-pointer"
                        >
                          <FaPlus />
                        </button>
                      </div>

                      {/* Subtotal */}
                      <div className="text-right min-w-[80px]">
                        <p className="text-xs text-gray-400 font-medium hidden sm:block">Total</p>
                        <p className="text-base sm:text-lg font-extrabold text-slate-900">
                          ₹{item.price * item.quantity}
                        </p>
                      </div>

                      {/* Remove */}
                      <button
                        onClick={() => removeFromCart(item.id, item.name)}
                        className="text-gray-400 hover:text-red-600 transition p-2 rounded-lg hover:bg-red-50 cursor-pointer"
                        title="Remove item"
                      >
                        <FaTrash className="text-sm" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Promo + Continue Shopping */}
              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
                <form onSubmit={handleApplyPromo} className="flex items-center gap-3 w-full sm:w-auto">
                  <div className="relative flex-1 sm:w-64">
                    <FaTag className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      placeholder="Promo Code (MEDISAVE20)"
                      className="w-full border border-gray-300 rounded-xl py-2.5 pl-10 pr-4 text-sm outline-none focus:border-green-600 transition"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm px-5 py-2.5 rounded-xl transition cursor-pointer whitespace-nowrap"
                  >
                    Apply
                  </button>
                </form>

                <NavLink
                  to="/products"
                  className="inline-flex items-center gap-2 text-[#10703F] hover:text-[#0b502d] font-bold text-sm transition"
                >
                  <FaArrowLeft className="text-xs" />
                  Continue Shopping
                </NavLink>
              </div>
            </div>

            {/* Right — Order Summary */}
            <div className="lg:col-span-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-3xl p-6 border border-gray-200 shadow-md sticky top-36"
              >
                <h3 className="text-xl font-extrabold text-slate-900 border-b border-gray-100 pb-4 mb-5">
                  Order Summary
                </h3>

                <div className="space-y-3.5 text-sm text-gray-600 mb-6">
                  <div className="flex items-center justify-between">
                    <span>Subtotal ({cartItems.length} items)</span>
                    <span className="font-bold text-slate-900">₹{subtotal}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Estimated Tax (5% GST)</span>
                    <span className="font-bold text-slate-900">₹{tax}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Delivery Fee</span>
                    {deliveryFee === 0 ? (
                      <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full text-xs">
                        FREE (within 5 KM)
                      </span>
                    ) : (
                      <span className="font-bold text-slate-900">₹{deliveryFee}</span>
                    )}
                  </div>
                  {isPromoApplied && (
                    <div className="flex items-center justify-between text-emerald-700 font-semibold bg-emerald-50 p-2 rounded-xl text-xs">
                      <span>Promo (MEDISAVE20)</span>
                      <span>- ₹{appliedDiscount}</span>
                    </div>
                  )}
                  <div className="border-t border-gray-200 pt-4 flex items-center justify-between text-base">
                    <span className="font-extrabold text-slate-900">Total Amount</span>
                    <span className="text-2xl font-extrabold text-[#10703F]">₹{total}</span>
                  </div>
                </div>

                <motion.button
                  onClick={handleCheckout}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-[#10703F] hover:bg-[#0b502d] text-white font-extrabold text-lg py-4 rounded-2xl shadow-md transition cursor-pointer flex items-center justify-center gap-3 mb-6"
                >
                  <FaLock className="text-sm" />
                  Proceed to Checkout
                </motion.button>

                <div className="space-y-3 pt-4 border-t border-gray-100 text-xs text-gray-500">
                  <div className="flex items-center gap-3">
                    <FaShieldAlt className="text-emerald-600 text-base flex-shrink-0" />
                    <span>100% Genuine & Verified Medicines</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <FaTruck className="text-emerald-600 text-base flex-shrink-0" />
                    <span>1 Hour Express Delivery (Within 5 KM)</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <FaCheckCircle className="text-emerald-600 text-base flex-shrink-0" />
                    <span>Safe & Encrypted Checkout</span>
                  </div>
                </div>
              </motion.div>
            </div>

          </div>
        )}
      </section>

      <Footer />
    </div>
  );
};

export default Cart;

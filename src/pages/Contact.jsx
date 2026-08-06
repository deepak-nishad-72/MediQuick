import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import toast, { Toaster } from "react-hot-toast";
import {
  FaPhone,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaUser,
  FaPaperPlane,
  FaTag,
  FaCommentDots,
} from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { BiCompass } from "react-icons/bi";

import contactHeroImg from "../assets/contact_hero.png";
import worldMapImg from "../assets/world_map.png";

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [focusedField, setFocusedField] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.message) {
      toast.error("Please fill in all required fields.");
      return;
    }
    toast.success("Thank you! Your message has been sent successfully.");
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  const formFields = [
    {
      name: "fullName",
      label: "Full Name",
      type: "text",
      required: true,
      icon: FaUser,
    },
    {
      name: "email",
      label: "Your Email",
      type: "email",
      required: true,
      icon: FaEnvelope,
    },
    {
      name: "phone",
      label: "phone",
      type: "tel",
      required: false,
      icon: FaPhone,
    },
    {
      name: "subject",
      label: "Subject",
      type: "text",
      required: false,
      icon: FaTag,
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
          style={{ backgroundImage: `url(${contactHeroImg})` }}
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
              Contact Us
            </h1>
            <p className="mt-3 text-base md:text-lg font-medium text-gray-200 tracking-wide drop-shadow">
              Contact / Home
            </p>
          </motion.div>
        </div>
      </div>

      {/* Main Contact Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Column - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full"
          >
            <form onSubmit={handleSubmit} className="space-y-7">
              {formFields.map((field, idx) => {
                const IconComponent = field.icon;
                const isFocused = focusedField === field.name;
                const hasValue = Boolean(formData[field.name]);

                return (
                  <motion.div
                    key={field.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                    className="relative"
                  >
                    {/* Animated Badge Label */}
                    <motion.span
                      initial={false}
                      animate={{
                        y: isFocused ? -2 : 0,
                        scale: isFocused ? 1.06 : 1,
                        backgroundColor: isFocused ? "#10703F" : "#000000",
                        boxShadow: isFocused
                          ? "0 4px 12px rgba(16, 112, 63, 0.3)"
                          : "0 2px 4px rgba(0, 0, 0, 0.1)",
                      }}
                      transition={{ type: "spring", stiffness: 400, damping: 25 }}
                      className="absolute -top-3 left-6 text-white text-xs font-semibold px-3 py-1 rounded-md z-10 pointer-events-none select-none"
                    >
                      {field.label}
                    </motion.span>

                    {/* Animated Input Field Container */}
                    <div className="relative flex items-center">
                      <motion.input
                        type={field.type}
                        name={field.name}
                        value={formData[field.name]}
                        onChange={handleChange}
                        onFocus={() => setFocusedField(field.name)}
                        onBlur={() => setFocusedField(null)}
                        whileFocus={{ scale: 1.01 }}
                        whileHover={{ scale: 1.005 }}
                        transition={{ type: "spring", stiffness: 350, damping: 25 }}
                        placeholder=""
                        className={`w-full border-2 rounded-2xl py-3.5 pl-5 pr-12 text-slate-800 text-base outline-none bg-white transition-colors duration-200 ${
                          isFocused
                            ? "border-[#10703F] shadow-lg shadow-green-600/10"
                            : hasValue
                            ? "border-green-600/60"
                            : "border-gray-300"
                        }`}
                        required={field.required}
                      />

                      {/* Icon Indicator inside Input */}
                      <motion.div
                        animate={{
                          scale: isFocused ? 1.15 : 1,
                          color: isFocused
                            ? "#10703F"
                            : hasValue
                            ? "#16a34a"
                            : "#9ca3af",
                          rotate: isFocused ? [0, -10, 10, 0] : 0,
                        }}
                        transition={{ duration: 0.3 }}
                        className="absolute right-4 text-lg pointer-events-none"
                      >
                        <IconComponent />
                      </motion.div>
                    </div>
                  </motion.div>
                );
              })}

              {/* Animated Textarea Message */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.4 }}
                className="relative"
              >
                {/* Animated Badge Label */}
                <motion.span
                  initial={false}
                  animate={{
                    y: focusedField === "message" ? -2 : 0,
                    scale: focusedField === "message" ? 1.06 : 1,
                    backgroundColor:
                      focusedField === "message" ? "#10703F" : "#000000",
                    boxShadow:
                      focusedField === "message"
                        ? "0 4px 12px rgba(16, 112, 63, 0.3)"
                        : "0 2px 4px rgba(0, 0, 0, 0.1)",
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className="absolute -top-3 left-6 text-white text-xs font-semibold px-3 py-1 rounded-md z-10 pointer-events-none select-none"
                >
                  Message
                </motion.span>

                <div className="relative flex items-start">
                  <motion.textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("message")}
                    onBlur={() => setFocusedField(null)}
                    whileFocus={{ scale: 1.01 }}
                    whileHover={{ scale: 1.005 }}
                    transition={{ type: "spring", stiffness: 350, damping: 25 }}
                    rows="5"
                    placeholder=""
                    className={`w-full border-2 rounded-2xl py-3.5 pl-5 pr-12 text-slate-800 text-base outline-none bg-white transition-colors duration-200 resize-none ${
                      focusedField === "message"
                        ? "border-[#10703F] shadow-lg shadow-green-600/10"
                        : formData.message
                        ? "border-green-600/60"
                        : "border-gray-300"
                    }`}
                    required
                  ></motion.textarea>

                  {/* Icon Indicator inside Textarea */}
                  <motion.div
                    animate={{
                      scale: focusedField === "message" ? 1.15 : 1,
                      color:
                        focusedField === "message"
                          ? "#10703F"
                          : formData.message
                          ? "#16a34a"
                          : "#9ca3af",
                    }}
                    transition={{ duration: 0.3 }}
                    className="absolute right-4 top-4 text-lg pointer-events-none"
                  >
                    <FaCommentDots />
                  </motion.div>
                </div>
              </motion.div>

              {/* Submit Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.5 }}
              >
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.03, boxShadow: "0 10px 25px -5px rgba(178, 216, 156, 0.6)" }}
                  whileTap={{ scale: 0.97 }}
                  className="bg-[#b2d89c] hover:bg-[#9ecc89] text-slate-900 font-bold text-lg py-3.5 px-8 rounded-2xl shadow-md transition-all duration-200 cursor-pointer flex items-center gap-3"
                >
                  <span>Send Message</span>
                  <motion.span
                    animate={{ x: [0, 4, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                  >
                    <FaPaperPlane className="text-sm" />
                  </motion.span>
                </motion.button>
              </motion.div>
            </form>
          </motion.div>

          {/* Right Column - Get in Touch Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-between h-full"
          >
            <div>
              <p className="text-gray-600 font-semibold text-base mb-1">
                Contact Us :-
              </p>
              <h2 className="text-4xl md:text-5xl font-extrabold text-[#95c553] tracking-tight mb-5">
                Get in Touch
              </h2>
              <p className="text-gray-600 italic leading-relaxed text-sm md:text-base mb-8">
                Nullam fermentum ullamcorper diam sit amet porta. Etiam ac enim
                velit. Ut ut mi sed turpis accumsan sagittis ac eu magna. Etiam ac
                nisi tellus. Morbi at velit nisi. Donec ut felis libero. Donec
                tincidunt consequat tellus, id mattis sapien condimentum
              </p>

              {/* Contact Info Items Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                {/* Call Us */}
                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-full border-2 border-slate-800 flex items-center justify-center text-slate-800 text-xl flex-shrink-0">
                    <FaPhone />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">
                      Call Us
                    </h3>
                    <p className="text-gray-600 text-sm mt-0.5">
                      +91 8423193193
                    </p>
                  </div>
                </motion.div>

                {/* Email Us */}
                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-full border-2 border-slate-800 flex items-center justify-center text-slate-800 text-xl flex-shrink-0">
                    <FaEnvelope />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">
                      Email Us
                    </h3>
                    <p className="text-gray-600 text-sm mt-0.5 break-all">
                      deepakn7267@gmail.com
                    </p>
                  </div>
                </motion.div>

                {/* Address */}
                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex items-start gap-4 sm:col-span-2"
                >
                  <div className="w-12 h-12 rounded-full border-2 border-slate-800 flex items-center justify-center text-slate-800 text-xl flex-shrink-0">
                    <BiCompass />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">
                      Address
                    </h3>
                    <p className="text-gray-600 text-sm mt-0.5 leading-snug">
                      Bishnpur khurnd dhanha tola sedar nagar Gorakhpur
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Follow Us On */}
            <div className="pt-4">
              <h4 className="font-bold text-slate-900 text-base mb-3">
                Follow Us On
              </h4>
              <div className="flex items-center gap-4">
                {[
                  { Icon: FaFacebookF, href: "https://facebook.com" },
                  { Icon: FaInstagram, href: "https://instagram.com" },
                  { Icon: FaTwitter, href: "https://twitter.com" },
                  { Icon: FaYoutube, href: "https://youtube.com" },
                ].map((social, idx) => (
                  <motion.a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ scale: 1.15, rotate: 5 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 rounded-full border-2 border-slate-800 flex items-center justify-center text-slate-800 hover:bg-slate-800 hover:text-white transition duration-200"
                  >
                    <social.Icon />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Real Google Map & Location Overlay Section */}
      <section className="relative w-full h-[420px] md:h-[500px] bg-slate-100 overflow-hidden mt-8 shadow-inner border-t border-b border-gray-200">
        {/* Real Interactive Google Maps Iframe */}
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d113970.65527376722!2d83.30826189999999!3d26.7605545!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3991446a0c332489%3A0x1cef3f18f26a0b!2sGorakhpur%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="MediQuick Gorakhpur Location"
          className="w-full h-full transition-all duration-300"
        ></iframe>

        {/* Floating Location Card Overlay */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="absolute top-6 left-6 md:top-10 md:left-14 bg-white/95 backdrop-blur-md rounded-2xl p-5 md:p-6 shadow-2xl max-w-xs md:max-w-sm w-full border border-gray-100 z-10 pointer-events-auto"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-bold text-slate-900 text-sm md:text-base">
                Uttar Pardesh India :-
              </h3>
              <p className="text-gray-600 text-xs md:text-sm mt-1 leading-snug">
                Vishunpur khurd dhanha tola , Sardar nagar Gorakhpur
              </p>
            </div>
            <div className="flex flex-col items-center justify-center text-slate-800">
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="w-9 h-9 rounded-full border border-slate-800 flex items-center justify-center text-slate-800 text-lg bg-white"
              >
                <BiCompass />
              </motion.div>
              <span className="text-[10px] text-gray-500 font-medium mt-0.5">
                Address
              </span>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
            <a
              href="https://maps.google.com/?q=Vishunpur+khurd+dhanha+tola+Sardar+nagar+Gorakhpur"
              target="_blank"
              rel="noreferrer"
              className="text-xs text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-1 transition"
            >
              View Location Map &gt;
            </a>
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              Live Store
            </span>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Contact;

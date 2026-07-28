import React, { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  FaPhone,
  FaEnvelope,
  FaLocationDot,
  FaArrowRight,
  FaHeadset,
} from "react-icons/fa6";
import { MdAccessTime, MdLocalPharmacy } from "react-icons/md";

const contactInfo = [
  {
    icon: FaPhone,
    title: "Call Us",
    value: "+91 8423193193",
    detail: "Available 24/7 for urgent medicine support",
  },
  {
    icon: FaEnvelope,
    title: "Email Us",
    value: "deepakn7267@gmail.com",
    detail: "We reply within a few hours",
  },
  {
    icon: FaLocationDot,
    title: "Visit Us",
    value: "Lucknow, Uttar Pradesh",
    detail: "Serving nearby areas with fast delivery",
  },
  {
    icon: MdAccessTime,
    title: "Working Hours",
    value: "Open Daily",
    detail: "9:00 AM - 9:00 PM",
  },
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <Navbar />

      <section className="max-w-7xl mx-auto px-4 pt-36 pb-16 md:pt-40 md:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="rounded-[32px] overflow-hidden bg-gradient-to-br from-green-50 via-white to-emerald-100 shadow-xl border border-green-100"
        >
          <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
            <div className="p-8 md:p-12 lg:p-16">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#10703F]">
                Contact Us
              </p>
              <h1 className="mt-3 text-3xl md:text-4xl font-bold text-slate-800">
                We’re here to help you with medicines and support
              </h1>
              <p className="mt-4 text-gray-600 leading-7">
                Need help placing an order, checking a prescription, or getting medicine advice?
                Our support team is ready to assist you quickly and professionally.
              </p>

              <div className="mt-8 grid sm:grid-cols-2 gap-4">
                {contactInfo.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div key={index} className="rounded-2xl border border-green-100 bg-white p-4 shadow-sm">
                      <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-green-100 p-2 text-[#10703F]">
                          <Icon className="text-lg" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-slate-800">{item.title}</h3>
                          <p className="text-sm text-gray-600">{item.value}</p>
                        </div>
                      </div>
                      <p className="mt-3 text-sm text-gray-500">{item.detail}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-[#10703F] p-8 md:p-12 lg:p-16 text-white">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-white/20 p-3">
                  <FaHeadset className="text-2xl" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold">Need urgent help?</h2>
                  <p className="text-sm text-green-100">Tell us briefly and we’ll contact you shortly.</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="mt-8 space-y-4">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-green-100 outline-none"
                  required
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-green-100 outline-none"
                  required
                />
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="How can we help you?"
                  rows="5"
                  className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-green-100 outline-none"
                  required
                />
                <button
                  type="submit"
                  className="flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-[#10703F] transition hover:scale-[1.02]"
                >
                  Send Message <FaArrowRight />
                </button>
                {submitted && (
                  <p className="rounded-xl bg-white/15 px-4 py-3 text-sm text-green-50">
                    Thanks! Your message has been received. We’ll get back to you soon.
                  </p>
                )}
              </form>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-8 rounded-[28px] border border-green-100 bg-white p-6 shadow-md md:p-8"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="text-xl font-semibold text-slate-800">Fast medicine support, anytime</h3>
              <p className="mt-2 text-gray-600">
                From prescription help to delivery queries, MediQuick keeps your care moving.
              </p>
            </div>
            <div className="flex items-center gap-3 rounded-2xl bg-green-50 px-4 py-3 text-[#10703F]">
              <MdLocalPharmacy className="text-2xl" />
              <span className="font-semibold">Trusted by local families</span>
            </div>
          </div>
        </motion.div>
      </section>

      <Footer />
    </>
  );
};

export default Contact;

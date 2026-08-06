import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { motion } from "framer-motion";
import { FaArrowRight, FaUpload, FaStar, FaQuoteRight } from "react-icons/fa6";
import { CiDeliveryTruck } from "react-icons/ci";
import { IoCheckboxOutline, IoPerson, IoAddOutline, IoRemoveOutline } from "react-icons/io5";
import { TbTruckReturn } from "react-icons/tb";
import { GrInsecure } from "react-icons/gr";
import { MdShoppingCartCheckout } from "react-icons/md";
import { CiSearch } from "react-icons/ci";

const service = [
  { icon: CiDeliveryTruck, title: "1 Hour Delivery", detail: "within 5 KM" },
  { icon: IoCheckboxOutline, title: "Genuine Medicines", detail: "100% Original" },
  { icon: TbTruckReturn, title: "Easy Returns", detail: "Free" },
  { icon: GrInsecure, title: "Secure Payments", detail: "100% Safe" },
];

const categories = [
  {
    img: "https://ik.imagekit.io/bumvzsaaz/christine-sandu-jwWtZrm67VI-unsplash.jpg?tr=w-150,h-150,q-70,f-auto",
    text: "Wellness",
    detail: "Vitamins & Supplements",
  },
  {
    img: "https://ik.imagekit.io/bumvzsaaz/pexels-deise-elen-2149983761-31406912.jpg?tr=w-150,h-150,q-70,f-auto",
    text: "Diabetes Care",
    detail: "Sugar Control",
  },
  {
    img: "https://ik.imagekit.io/bumvzsaaz/pexels-suzyhazelwood-3652097.jpg?tr=w-150,h-150,q-70,f-auto",
    text: "Personal Care",
    detail: "Daily Essentials",
  },
  {
    img: "https://ik.imagekit.io/bumvzsaaz/pexels-shvetsa-3683045.jpg?tr=w-150,h-150,q-70,f-auto",
    text: "Baby Care",
    detail: "Mother & Baby",
  },
  {
    img: "https://ik.imagekit.io/bumvzsaaz/pexels-castorlystock-4058232.jpg?tr=w-150,h-150,q-70,f-auto",
    text: "Skin Care",
    detail: "Healthy Skin",
  },
  {
    img: "https://ik.imagekit.io/bumvzsaaz/pexels-anntarazevich-7904442.jpg?tr=w-150,h-150,q-70,f-auto",
    text: "Health Devices",
    detail: "BP & Glucose Monitor",
  },
];

const SellingMedicines = [
  {
    img: "https://ik.imagekit.io/bumvzsaaz/pexels-n-voitkevich-7526066.jpg?tr=w-300,h-200,q-70,f-auto",
    text: "HEALTHPLUS",
    name: "Poliyo",
    price: "$100.00",
  },
  {
    img: "https://ik.imagekit.io/bumvzsaaz/pexels-polina-tankilevitch-3873140.jpg?tr=w-300,h-200,q-70,f-auto",
    text: "VITAVITAL",
    name: "Vitamin D3 2000IU",
    price: "$200.00",
  },
  {
    img: "https://ik.imagekit.io/bumvzsaaz/pexels-j-kaur-1648715977-28300481.jpg?tr=w-300,h-200,q-70,f-auto",
    text: "PUREHANDS",
    name: "Advanced Sanitizer",
    price: "$150.00",
  },
  {
    img: "https://ik.imagekit.io/bumvzsaaz/pexels-pixabay-51929.jpg?tr=w-300,h-200,q-70,f-auto",
    text: "VITAVITAL",
    name: "Daily Multivitamins",
    price: "$99.00",
  },
  {
    img: "https://ik.imagekit.io/bumvzsaaz/pexels-castorlystock-4058232.jpg?tr=w-300,h-200,q-70,f-auto",
    text: "HEALTHPLUS",
    name: "Combflain",
    price: "$100",
  },
  {
    img: "https://ik.imagekit.io/bumvzsaaz/pexels-deise-elen-2149983761-31406912.jpg?tr=w-300,h-200,q-70,f-auto",
    text: "VITAVITAL",
    name: "Vitamin D3 2000IU",
    price: "$55.00",
  },
];

const choose = [
  { icon: CiDeliveryTruck, title: "Fast Delivery", detail: "Within 1 Hour (5 KM)" },
  { icon: IoCheckboxOutline, title: "Genuine Medicines", detail: "100% Original" },
  { icon: TbTruckReturn, title: "Easy Returns", detail: "Free" },
  { icon: GrInsecure, title: "Secure Payments", detail: "100% Safe" },
  { icon: IoPerson, title: "Trusted Pharmacy", detail: "Licensed & Verified" }
];

const testimonials = [
  {
    name: "Rahul Sharma",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    text: "Very fast delivery and genuine medicines. Highly recommended!",
  },
  {
    name: "Priya Verma",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    text: "Best pharmacy online. Delivery within 1 hour is amazing!",
  },
  {
    name: "Amit Patel",
    image: "https://randomuser.me/api/portraits/men/55.jpg",
    text: "Easy to use and great customer support.",
  },
];

const faqData = [
  {
    question: "Do I need a prescription to order?",
    answer: "Yes, prescription medicines require a valid doctor's prescription.",
  },
  {
    question: "How can I upload a prescription?",
    answer: "Click the Upload Prescription button and choose your image or PDF.",
  },
  {
    question: "What is the delivery time?",
    answer: "We deliver within 1 hour inside the 5 KM delivery area.",
  },
  {
    question: "Do you deliver outside 5 KM?",
    answer: "Currently, our express delivery service is available only within 5 KM.",
  },
];

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.05 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" }
  },
};

const Home = () => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 mt-40 md:mt-20 pb-16 md:pt-40 md:pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center gap-10 py-10">
          {/* Content */}
          <motion.div
            className="w-full lg:w-1/2 text-center lg:text-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm font-bold text-[#10703F]">Your Health, Our Priority</p>
            <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              Order Medicines Online & Get <span className="text-[#10703F]">1 Hour Delivery</span><br />within 5 KM
            </h1>
            <p className="mt-4 text-gray-600">Genuine medicines, secure payments and fast delivery at your doorstep.</p>

            {/* Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <motion.a href="/products" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="bg-[#10703F] text-white px-6 py-3 rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-sm">
                Shop Medicines <FaArrowRight />
              </motion.a>
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="border border-[#10703F] text-[#10703F] px-6 py-3 rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-sm">
                Upload Prescription <FaUpload />
              </motion.button>
            </div>

            {/* Services */}
            <div className="grid grid-cols-2 gap-4 mt-10 bg-white p-4 rounded-2xl shadow-md">
              {service.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center gap-2"
                  >
                    <Icon className="text-3xl text-[#10703F]" />
                    <div>
                      <h5 className="text-xs sm:text-sm font-semibold">{item.title}</h5>
                      <p className="text-xs text-gray-500">{item.detail}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            
          </motion.div>

          {/* Hero Image */}
          <div className="w-full lg:w-1/2 flex justify-center">
            <motion.img
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              src="https://ik.imagekit.io/bumvzsaaz/ChatGPT%20Image%20Jul%2017,%202026,%2003_22_02%20PM.png?tr=w-500,q-70,f-auto"
              alt="Hero"
              className="w-[260px] sm:w-[320px] md:w-[400px] lg:w-[500px] h-auto object-contain rounded-xl"
            />
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-between items-center pb-10"
          >
            <div>
              <h1 className="mt-4 text-xl font-semibold">Shop by Category</h1>
              <span className="text-xs text-gray-500">Browse our wide range of pharmaceutical and wellness products</span>
            </div>
            <motion.div whileHover={{ x: 4 }} className="text-[#10703F] flex items-center gap-2 cursor-pointer">
              <a href="#" className="text-xs font-medium">View all Categories</a>
              <FaArrowRight className="text-xl" />
            </motion.div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6"
          >
            {categories.map((item, index) => (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{ y: -6, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group transform-gpu will-change-transform bg-white rounded-3xl p-5 border border-gray-100 shadow-sm cursor-pointer text-center hover:shadow-md transition-shadow duration-300"
              >
                <div className="w-24 h-24 mx-auto rounded-full overflow-hidden bg-gray-100">
                  <img
                    src={item.img}
                    alt={item.text}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transform-gpu transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-gray-900">{item.text}</h3>
                <p className="mt-2 text-sm text-gray-500">{item.detail}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Best Selling Medicines */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-between items-center pb-10"
          >
            <div>
              <h1 className="mt-4 text-xl font-semibold">Best Selling Medicines</h1>
              <span className="text-xs text-gray-500">Top choices trusted by our community.</span>
            </div>
            <motion.div whileHover={{ x: 4 }} className="text-[#10703F] flex items-center gap-2 cursor-pointer">
              <a href="#" className="text-xs font-medium">Shop all</a>
              <FaArrowRight className="text-xl" />
            </motion.div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          >
            {SellingMedicines.map((item, index) => (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{ y: -6, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group transform-gpu will-change-transform bg-white rounded-3xl p-5 border border-gray-200 shadow-sm cursor-pointer hover:shadow-md transition-shadow duration-300"
              >
                <div className="h-32 mx-auto rounded-xl overflow-hidden bg-gray-100">
                  <img
                    src={item.img}
                    alt={item.text}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transform-gpu transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <span className="mt-5 block text-xs font-semibold text-[#10703F]">{item.text}</span>
                <p className="font-semibold mt-1 truncate">{item.name}</p>
                <span className="block text-xl font-semibold text-[#10703F] mt-2">{item.price}</span>

                <div className="p-3 border rounded-xl mt-3 bg-[#10703F] text-white text-center transition-colors duration-200 hover:bg-[#0b502d]">
                  <a href="#" className="inline-flex items-center justify-center font-semibold gap-3 w-full">
                    <MdShoppingCartCheckout className="text-xl" /> Add to Cart
                  </a>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Delivery Section */}
      <section className="pb-5 pt-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="w-full bg-green-100 flex flex-col sm:flex-row items-center gap-6 rounded-2xl p-6 shadow-sm">
            <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-white flex items-center justify-center shadow-sm">
              <img
                src="https://ik.imagekit.io/bumvzsaaz/delivery-man-riding-a-red-scooter-cartoon-illustration-illustration-isolated-on-white-background-vector.jpg?tr=w-150,q-70,f-auto"
                alt="deliveryImage"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-contain"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="flex-1 flex flex-col sm:flex-row justify-between items-center gap-4 w-full"
            >
              <div className="text-center sm:text-left">
                <h2 className="text-xl font-bold text-[#10703F]">1 Hour Delivery Within 5 KM</h2>
                <p className="text-xs text-gray-500 mt-1">Fast delivery for your medicines right at your doorstep.</p>
              </div>

              <motion.div
                whileHover={{ x: 4 }}
                className="text-[#10703F] flex items-center gap-2 cursor-pointer bg-white sm:bg-transparent px-4 py-2 sm:p-0 rounded-xl shadow-sm sm:shadow-none font-semibold text-sm shrink-0"
              >
                <a href="#">Order Now</a>
                <FaArrowRight className="text-lg" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Upload Prescription Section */}
      <section className="pb-5">
        <div className="max-w-7xl mx-auto px-4">
          <div className="w-full flex flex-col sm:flex-row items-center gap-6 rounded-2xl p-6 border border-gray-200 shadow-sm bg-white">
            <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-gray-50 flex items-center justify-center shadow-sm">
              <img
                src="https://ik.imagekit.io/bumvzsaaz/istockphoto-2162707468-612x612.jpg?tr=w-150,q-70,f-auto"
                alt="prescriptionImage"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-contain"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="flex-1 flex flex-col sm:flex-row justify-between items-center gap-4 w-full"
            >
              <div className="text-center sm:text-left">
                <h2 className="text-xl font-bold text-gray-900">Upload Prescription</h2>
                <p className="text-xs text-gray-500 mt-1">Upload Prescription and we will ensure you get the right medicines.</p>
              </div>

              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="text-white bg-[#10703F] flex items-center justify-center gap-2 cursor-pointer px-5 py-2.5 rounded-xl font-semibold text-sm shadow-sm shrink-0"
              >
                <a href="#">Upload Now</a>
                <FaUpload className="text-base" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-5">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 bg-green-50 p-6 rounded-2xl border border-green-100">
            {choose.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="flex flex-col items-center text-center p-2">
                  <div className="bg-white p-3 rounded-full shadow-sm mb-3">
                    <Icon className="text-2xl text-[#10703F]" />
                  </div>
                  <h5 className="text-sm font-semibold text-gray-900">{item.title}</h5>
                  <p className="text-xs text-gray-500 mt-1">{item.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials & FAQs */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        {/* Testimonials */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-10">What Our Customers Say</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((item, index) => (
              <div key={index} className="relative bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
                <div className="flex items-center gap-4 mb-4">
                  <img src={item.image} alt={item.name} className="w-14 h-14 rounded-full object-cover border" />
                  <div>
                    <h3 className="font-semibold text-gray-900">{item.name}</h3>
                    <div className="flex text-yellow-400 mt-1 gap-0.5">
                      {[...Array(5)].map((_, i) => <FaStar key={i} className="text-sm" />)}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">{item.text}</p>
                <FaQuoteRight className="absolute bottom-5 right-5 text-3xl text-gray-200" />
              </div>
            ))}
          </div>
        </div>

        {/* FAQs */}
        <div>
          <h2 className="text-3xl font-bold text-center mb-10">Frequently Asked Questions</h2>
          <div className="space-y-4 max-w-3xl mx-auto">
            {faqData.map((item, index) => (
              <div key={index} className="border border-gray-200 rounded-xl bg-white overflow-hidden shadow-sm">
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex justify-between items-center px-5 py-4 font-semibold text-left text-gray-800 hover:bg-gray-50 transition-colors"
                >
                  <span>{item.question}</span>
                  {openIndex === index ? <IoRemoveOutline size={20} className="text-[#10703F]" /> : <IoAddOutline size={20} className="text-[#10703F]" />}
                </button>
                {openIndex === index && (
                  <div className="px-5 pb-4 text-gray-600 text-sm border-t border-gray-50 pt-3 bg-gray-50/50">
                    {item.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Home;
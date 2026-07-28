import React from 'react';
import { motion } from "framer-motion";
import Navbar from '../components/Navbar';
import { BsSpeedometer } from "react-icons/bs";
import { MdVerified } from "react-icons/md";
import { GrUserExpert } from "react-icons/gr";
import { FaArrowRight } from "react-icons/fa6";
import Footer from "../components/Footer";

const standards = [
    {
        icon: BsSpeedometer,
        name: "Unmatched Speed",
        details: "Proprietary routing algorithms ensure your medication reaches you in under an hour for urgent needs.",
    },
    {
        icon: MdVerified,
        name: "100% Authentic",
        details: "Every tablet is traced from manufacturer to doorstep with blockchain-verified chain of custody.",
    },
    {
        icon: GrUserExpert,
        name: "Expert Support",
        details: "24/7 access to licensed clinical pharmacists for consultations and dosage guidance.",
    },
];

const SellingMedicines = [
    {
        img: "https://ik.imagekit.io/bumvzsaaz/Build%20a%20rewarding%20future%20in%20healthcare%20with-Photoroom.png?updatedAt=1782959428040",
        text: "Clinical Research Head",
        name: "Dr.Sumit Kumar ",

    },
    {
        img: "https://ik.imagekit.io/bumvzsaaz/Gallery-photo-2.webp?updatedAt=1782729639724",
        text: "Operations Director",
        name: "Dr, Patel Vishkarma",

    },
    {
        img: "https://ik.imagekit.io/bumvzsaaz/Doctor-image-5.avif?updatedAt=1782727105648",
        text: "Clinical Research Head",
        name: "Dr, Saurabh Kumar",
    },
    {
        img: "https://ik.imagekit.io/bumvzsaaz/Doctor-image-4.avif?updatedAt=1782727105504",
        text: "Operations Director",
        name: "Dr, Satish Vrma",
    },
    {
        img: "https://ik.imagekit.io/bumvzsaaz/Health-image-4.jpeg?updatedAt=1782725878410",
        text: "Quality Lead",
        name: "Dr, Vishal Kumar",
    },
    {
        img: "https://ik.imagekit.io/bumvzsaaz/Health-image-2.jpeg?updatedAt=1782724056979",
        text: "Chief Pharmacist",
        name: "Dr, Sunil Kumar",
    },
];

// Framer Motion Animation Variants
const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const About = () => {
    return (
        <>
            <Navbar />

            {/* Main Section */}
            <section className="max-w-6xl mx-auto px-4 mt-40 md:mt-20 pb-16 md:pt-40 md:pb-20">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="bg-green-50 border border-slate-100 rounded-3xl p-8 shadow-xl md:flex items-center gap-10"
                >
                    {/* Founder Image & Details */}
                    <div className="md:w-1/4 text-center mb-6 md:mb-0">
                        <div className="w-40 h-40 mx-auto rounded-2xl bg-slate-200 overflow-hidden shadow-md border-4 border-purple-100 flex items-center justify-center text-slate-400">
                            <img
                                src='https://ik.imagekit.io/bumvzsaaz/IMG_20260105_094652.jpg.jpeg'
                                alt='Mr. Deepak Kumar'
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <h3 className="text-lg font-bold text-slate-800 mt-3">Mr. Deepak Kumar</h3>
                        <span className="bg-amber-100 text-amber-900 text-xs font-semibold px-3 py-1 rounded-full mt-1 inline-block">
                            FOUNDER & CHAIRMAN
                        </span>
                    </div>

                    {/* Content Area */}
                    <div className="md:w-3/4">
                        <span className="text-sm font-bold tracking-wider text-[#10703F] block mb-2">OUR VISION</span>

                        <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
                            Pioneering the Future of Local Healthcare
                        </h3>

                        <p className='text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed'>
                            Bridging the vital gap between local pharmacy expertise and digital-first speed to ensure no one waits for the care they need.
                        </p>

                        {/* Buttons */}
                        <div className='flex flex-wrap gap-4 mt-6'>
                            <a href='#' className='bg-[#10703F] text-white px-6 py-3 rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-md hover:bg-[#0c5630] transition-colors'>
                                Our Mission
                            </a>
                            <a href='#' className='border border-[#10703F] text-[#10703F] px-6 py-3 rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-sm hover:bg-emerald-50 transition-colors'>
                                View Careers
                            </a>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* Stats Section */}
            <section className="w-full pb-24">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="bg-green-50 border-y border-slate-100 p-8 shadow-md w-full"
                >
                    <div className='max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-gray-200'>
                        <div className="py-4 md:py-0">
                            <h2 className="text-3xl font-extrabold text-[#10703F]">2M+</h2>
                            <p className="text-gray-500 font-medium mt-1">Families Served</p>
                        </div>

                        <div className="py-4 md:py-0">
                            <h2 className="text-3xl font-extrabold text-[#10703F]">99%</h2>
                            <p className="text-gray-500 font-medium mt-1">On-Time Delivery</p>
                        </div>

                        <div className="py-4 md:py-0">
                            <h2 className="text-3xl font-extrabold text-[#10703F]">500+</h2>
                            <p className="text-gray-500 font-medium mt-1">Partner Pharmacies</p>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* Why Choose Us Text Section */}
            <section className="max-w-6xl mx-auto px-4 pb-32">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center"
                >
                    <div>
                        <span className="text-sm font-bold tracking-wider text-[#10703F] block mb-2">WHY CHOOSE US</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6 leading-tight">
                            We Are Redefining Healthcare Accessibility
                        </h2>
                        <p className="text-gray-600 mb-4 leading-relaxed">
                            Our advanced logistics network connects you with verified neighborhood pharmacies instantly. No more driving around or standing in long lines just to get your prescriptions.
                        </p>
                        <div className='border-l-4 rounded rounded-xl items-center justify-center border-[#10703F] bg-green-50'>
                            <p className="text-gray-600 leading-relaxed p-5">
                                With a 1-hour fast delivery window within 5 KMs, we bring high-quality healthcare and expert guidance right to your doorstep whenever you need it.
                            </p>
                        </div>
                    </div>

                    <div className="relative w-full h-[350px] sm:h-[400px]">
                        <div className="absolute top-0 left-0 w-2/3 h-4/5 rounded-2xl overflow-hidden shadow-xl border-4 border-white z-10">
                            <img
                                src="https://ik.imagekit.io/bumvzsaaz/istockphoto-2162707468-612x612.jpg?updatedAt=1784356297322"
                                alt="Healthcare Service"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="absolute bottom-0 right-0 w-2/3 h-4/5 rounded-2xl overflow-hidden shadow-2xl border-4 border-white z-20">
                            <img
                                src="https://ik.imagekit.io/bumvzsaaz/delivery-man-riding-a-red-scooter-cartoon-illustration-illustration-isolated-on-white-background-vector.jpg?updatedAt=1784353051399"
                                alt="Medicine Delivery"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* Our Standards Grid Section */}
            <section className="py-20 bg-gradient-to-b from-green-50 to-white">
                <div className="max-w-7xl mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="text-center mb-14"
                    >
                        <p className="text-green-600 font-semibold uppercase tracking-widest">
                            Why Choose Us
                        </p>
                        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mt-3">
                            Our Standards
                        </h2>
                        <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
                            Experience healthcare delivery built on speed, trust, and professional expertise.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {standards.map((item, index) => {
                            const Icon = item.icon;
                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 50 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{
                                        duration: 0.5,
                                        delay: index * 0.2,
                                    }}
                                    viewport={{ once: true }}
                                    whileHover={{
                                        y: -10,
                                        scale: 1.03,
                                    }}
                                    className="group bg-white rounded-3xl p-8 border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-300"
                                >
                                    <div className="w-16 h-16 rounded-2xl bg-green-100 flex items-center justify-center group-hover:bg-green-600 transition duration-300">
                                        <Icon className="text-3xl text-green-600 group-hover:text-white transition duration-300" />
                                    </div>
                                    <h3 className="text-2xl font-bold mt-6 text-gray-900">
                                        {item.name}
                                    </h3>
                                    <p className="text-gray-600 mt-4 leading-7">
                                        {item.details}
                                    </p>
                                    <div className="mt-6 h-1 w-12 bg-green-600 rounded-full group-hover:w-full transition-all duration-500"></div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Best Selling Medicines Section */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex justify-between items-center pb-10"
                    >
                        <div>
                            <h1 className="mt-4 text-xl font-semibold">Led by Medical Professionals</h1>
                            <span className="text-xs text-gray-500">The minds ensuring your safety and satisfaction.</span>
                        </div>
                        <motion.div whileHover={{ x: 4 }} className="text-[#10703F] flex items-center gap-2 cursor-pointer">
                            <a href="#" className="text-xs font-medium">Seen all advisors</a>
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
                                <div className="h-60 mx-auto rounded-xl overflow-hidden bg-gray-100">
                                    <img
                                        src={item.img}
                                        alt={item.text}
                                        loading="lazy"
                                        decoding="async"
                                        className="w-full h-full object-cover transform-gpu transition-transform duration-300 group-hover:scale-105"
                                    />
                                </div>
                                <p className="font-semibold mt-1 truncate">{item.name}</p>
                                <span className="mt-5 block text-xs font-semibold text-[#10703F]">{item.text}</span>


                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>


            <section className="py-20 bg-gradient-to-b  to-white">
                <div className="max-w-7xl mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="text-center "
                    >
                        <div className='border h-70 rounded-xl bg-green-50 border-[#10703F] flex flex-col items-center justify-center text-center px-6'>
                            <h3 className="text-4xl font-bold text-slate-800 mb-2">
                                Experience Priority Care Today
                            </h3>
                            <p className="text-sm text-gray-600 max-w-md mb-4">
                                Join over 2 million families who trust MediQuick for their daily health essentials and emergency medications.
                            </p>
                            <a
                                href='/products'
                                className="bg-[#10703F] text-white px-5 py-2.5 rounded-lg text-sm font-semibold shadow-sm hover:bg-[#0c5630] transition-colors"
                            >
                                Shop Medicines
                            </a>
                        </div>
                    </motion.div>
                </div>
            </section>
            <Footer/>
        </>
    );
};

export default About;
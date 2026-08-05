import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaPhoneAlt,
} from "react-icons/fa";
import { CiLinkedin } from "react-icons/ci";


import {
  MdEmail,
  MdLocationOn,
  MdAccessTime,
  MdLocalPharmacy,
} from "react-icons/md";

import {
  SiVisa,
  SiMastercard,
  SiRazorpay,
} from "react-icons/si";
import { FaBriefcaseMedical } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#0B4F2A] text-white mt-20">

      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">

          {/* Logo */}

          <div>
            <div className="flex items-center gap-3">
              <div className="bg-white text-green-700 p-2 rounded-lg">
                <FaBriefcaseMedical size={28} />
              </div>

              <div>
                <h2 className="text-3xl font-bold">
                  MediQuick
                </h2>

                <p className="text-sm text-green-200">
                  Your Health, Our Priority
                </p>
              </div>
            </div>

            <p className="mt-6 text-gray-200 leading-7">
              MediQuick is your trusted online medical
              store. We deliver medicines at your doorstep
              with fast delivery and secure payments.
            </p>

            <div className="flex gap-4 mt-6">

              <a
                href="https://www.facebook.com/profile.php?id=100093855240672&locale=en_GB"
                className="w-10 h-10 rounded-full border border-green-400 flex items-center justify-center hover:bg-white hover:text-green-700 duration-300"
              >
                <FaFacebookF />
              </a>

              <a
                href="https://www.instagram.com/deepak_nishad_72/"
                className="w-10 h-10 rounded-full border border-green-400 flex items-center justify-center hover:bg-white hover:text-green-700 duration-300"
              >
                <FaInstagram />
              </a>

              <a
                href="https://www.linkedin.com/in/deepak-nishad-07588a339/"
                className="w-10 h-10 rounded-full border border-green-400 flex items-center justify-center hover:bg-white hover:text-green-700 duration-300"
              >
                <CiLinkedin />

              </a>

              <a
                href="https://web.whatsapp.com/"
                className="w-10 h-10 rounded-full border border-green-400 flex items-center justify-center hover:bg-white hover:text-green-700 duration-300"
              >
                <FaWhatsapp />
              </a>

            </div>
          </div>

          {/* Quick Links */}

          <div>
            <h3 className="text-xl font-semibold mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-gray-200">
              <li><a href="/">Home</a></li>
              <li><a href="/products">Medicines</a></li>
              <li><a href="/categories">Categories</a></li>
              <li><a href="/offers">Offers</a></li>
              <li><a href="/about">About Us</a></li>
              <li><a href="/contact">Contact Us</a></li>
            </ul>
          </div>

          {/* Customer Care */}

          <div>
            <h3 className="text-xl font-semibold mb-5">
              Customer Care
            </h3>

            <ul className="space-y-3 text-gray-200">
              <li>Track Order</li>
              <li>Return Policy</li>
              <li>Shipping Policy</li>
              <li>Privacy Policy</li>
              <li>Terms & Conditions</li>
              <li>FAQs</li>
            </ul>
          </div>

          {/* Categories */}

          <div>
            <h3 className="text-xl font-semibold mb-5">
              Categories
            </h3>

            <ul className="space-y-3 text-gray-200">
              <li>Pain Relief</li>
              <li>Antibiotics</li>
              <li>Vitamins</li>
              <li>Ayurveda</li>
              <li>Baby Care</li>
              <li>Personal Care</li>
            </ul>
          </div>

          {/* Contact */}

          <div>

            <h3 className="text-xl font-semibold mb-5">
              Contact Us
            </h3>

            <div className="space-y-5 text-gray-200">

              <div className="flex gap-3">
                <FaPhoneAlt className="mt-1" />
                <span>+91 8423193193</span>
              </div>

              <div className="flex gap-3">
                <MdEmail className="mt-1" />
                <span>deepakn7267@gmail.com</span>
              </div>

              <div className="flex gap-3">
                <MdLocationOn className="mt-1 text-xl" />
                <span>
                 Bishnpur khurd dhanha tola sardar nagar Gorakhpur
                </span>
              </div>

              <div className="flex gap-3">
                <MdAccessTime className="mt-1" />
                <span>
                  Mon - Sun
                  <br />
                  9:00 AM - 9:00 PM
                </span>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Bottom */}

      <div className="border-t border-green-700">

        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row justify-between items-center gap-5">

          <p className="text-sm text-gray-300">
            © 2025 MediQuick. All Rights Reserved.
          </p>

          <div className="flex items-center gap-5 text-4xl">
            <SiVisa />
            <SiMastercard />
            <SiRazorpay />
          </div>

          <p className="text-sm text-gray-300">
            Cash on Delivery Available
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;
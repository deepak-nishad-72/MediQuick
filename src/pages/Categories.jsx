import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const categories = [
  {
    title: "Pain Relief",
    subtitle: "Paracetamol, ibuprofen, and fast-acting tablets",
    icon: "🩹",
    tag: "Quick relief",
    accent: "bg-rose-50",
  },
  {
    title: "Fever & Cold",
    subtitle: "Cough syrups, nasal care, and fever medicines",
    icon: "🤧",
    tag: "Seasonal care",
    accent: "bg-sky-50",
  },
  {
    title: "Digestive Care",
    subtitle: "Antacids, probiotics, and stomach relief essentials",
    icon: "🧠",
    tag: "Gut health",
    accent: "bg-amber-50",
  },
  {
    title: "Heart & BP",
    subtitle: "Blood pressure, cholesterol, and heart support",
    icon: "❤️",
    tag: "Daily support",
    accent: "bg-red-50",
  },
  {
    title: "Women’s Health",
    subtitle: "Supplements, vitamins, and wellness support",
    icon: "🌸",
    tag: "Care for her",
    accent: "bg-pink-50",
  },
  {
    title: "Baby & Family",
    subtitle: "Baby care, immunity boosters, and family essentials",
    icon: "🍼",
    tag: "Family care",
    accent: "bg-violet-50",
  },
];

const Categories = () => {
  return (
    <>
      <Navbar />

      <section className="max-w-7xl mx-auto px-4 py-10 mt-50 md:mt-50">
        <div className="text-center mb-10">
          <p className="text-[#10703F] font-semibold text-sm uppercase tracking-[0.25em]">
            Browse by category
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
            Find medicines for every need
          </h1>
          <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
            Choose from trusted categories for everyday health, wellness, and family care.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((item, index) => (
            <div
              key={index}
              className={`rounded-2xl border border-gray-200 p-6 shadow-sm transition hover:shadow-md ${item.accent}`}
            >
              <div className="flex items-center justify-between">
                <div className="text-4xl">{item.icon}</div>
                <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-[#10703F]">
                  {item.tag}
                </span>
              </div>

              <h3 className="mt-4 text-xl font-semibold text-gray-900">{item.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{item.subtitle}</p>
              <button className="mt-5 text-sm font-medium text-[#10703F] hover:underline">
                View medicines →
              </button>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-3xl border border-green-100 bg-[#f5fbf7] p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900">
                Need a prescription medicine?
              </h2>
              <p className="mt-2 text-gray-600">
                Upload your prescription and we’ll help you discover the right category quickly.
              </p>
            </div>
            <button className="rounded-full bg-[#10703F] px-5 py-3 text-sm font-semibold text-white hover:bg-green-700">
              Upload Prescription
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Categories;

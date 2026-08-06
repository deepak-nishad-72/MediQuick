import React from "react";
import { FaCartPlus } from "react-icons/fa";
import { useCart } from "../context/CartContext";

const MedicineCard = ({ medicine }) => {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200">

      {/* Image */}
      <div className="relative h-56 overflow-hidden">

        <img
          src={medicine.image}
          alt={medicine.name}
          className="w-full h-full object-cover hover:scale-105 transition duration-300"
        />

        {medicine.rx && (
          <span className="absolute top-3 right-3 bg-white shadow px-2 py-1 rounded-full text-[11px] font-semibold text-gray-700">
             Rx Required
          </span>
        )}

        {medicine.discount > 0 && (
          <span className="absolute top-3 left-3 bg-red-500 text-white text-xs px-2 py-1 rounded">
            {medicine.discount}% OFF
          </span>
        )}
      </div>

      {/* Details */}
      <div className="p-4">

        <p className="text-xs uppercase text-sky-600 font-semibold">
          {medicine.company}
        </p>

        <h3 className="text-xl font-bold mt-2 line-clamp-2">
          {medicine.name}
        </h3>

        <p className="text-sm text-gray-500 mt-1">
          {medicine.subCategory}
        </p>

        {/* Price */}
        <div className="flex items-center gap-3 mt-3">

          <span className="text-2xl font-bold text-green-700">
            ₹{medicine.price}
          </span>

          {medicine.oldPrice > medicine.price && (
            <span className="text-gray-400 line-through">
              ₹{medicine.oldPrice}
            </span>
          )}

        </div>

        {/* Button */}
        <button
          onClick={() => addToCart(medicine)}
          className="mt-5 w-full bg-[#10703F] hover:bg-[#0b502d] text-white py-3 rounded-xl flex justify-center items-center gap-2 font-semibold transition cursor-pointer shadow-sm hover:shadow-md active:scale-[0.98]"
        >
          <FaCartPlus />
          Add to Cart
        </button>

      </div>
    </div>
  );
};

export default MedicineCard;
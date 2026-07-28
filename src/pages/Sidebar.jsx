import { useState } from "react";
import { FaChevronDown, FaChevronRight } from "react-icons/fa";

const categories = [
  {
    title: "Wellness",
    children: [
      "Protein",
      "Multivitamin",
      "Calcium",
      "Omega 3",
    ],
  },
  {
    title: "Baby Care",
    children: [
      "Baby Powder",
      "Baby Lotion",
      "Baby Soap",
      "Baby Oil",
    ],
  },
  {
    title: "Child Care",
    children: [
      "Baby Syrup",
      "Baby Drops",
      "Kids Vitamins",
      "Kids Tablets",
    ],
  },
  {
    title: "Chronic Care",
    children: [
      "Diabetes",
      "BP",
      "Asthma",
      "Thyroid",
    ],
  },
  {
    title: "OTC",
    children: [
      "Fever",
      "Cold",
      "Cough",
      "Pain Relief",
      "Digestion",
    ],
  },
];

const Sidebar = ({
  selectedCategory,
  setSelectedCategory,
}) => {
  const [open, setOpen] = useState({});

  const toggle = (title) => {
    setOpen((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  return (
    <aside className="w-full bg-white rounded-xl shadow p-5">

      <h2 className="text-xl font-bold mb-5">
        Categories
      </h2>

      <button
        onClick={() => setSelectedCategory("All")}
        className={`w-full text-left mb-3 font-medium ${
          selectedCategory === "All"
            ? "text-green-600"
            : ""
        }`}
      >
        All Medicines
      </button>

      {categories.map((cat) => (
        <div key={cat.title} className="mb-3">

          <button
            onClick={() => {
              toggle(cat.title);
              setSelectedCategory(cat.title);
            }}
            className="flex justify-between items-center w-full py-2 font-medium hover:text-green-600"
          >
            {cat.title}

            {open[cat.title] ? (
              <FaChevronDown size={14} />
            ) : (
              <FaChevronRight size={14} />
            )}
          </button>

          {open[cat.title] && (
            <div className="ml-5 mt-2 space-y-2">

              {cat.children.map((item) => (
                <button
                  key={item}
                  onClick={() =>
                    setSelectedCategory(item)
                  }
                  className={`block text-sm hover:text-green-600 ${
                    selectedCategory === item
                      ? "text-green-600 font-semibold"
                      : "text-gray-600"
                  }`}
                >
                  • {item}
                </button>
              ))}

            </div>
          )}

        </div>
      ))}

    </aside>
  );
};

export default Sidebar;
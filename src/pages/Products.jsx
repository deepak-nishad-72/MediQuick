import { useState, useMemo } from "react";
import { FaSearch } from "react-icons/fa";
import Sidebar from "./Sidebar";
import MedicineCard from "./MedicineCard";
import { medicines } from "../data/medicines";
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const Products = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const perPage = 9;

  // Search + Category Filter
  const filteredMedicines = useMemo(() => {
    return medicines.filter((item) => {
      const matchSearch = item.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchCategory =
        category === "All" ||
        item.category === category ||
        item.subCategory === category;

      return matchSearch && matchCategory;
    });
  }, [search, category]);

  const totalPages = Math.ceil(filteredMedicines.length / perPage);

  const displayedMedicines = filteredMedicines.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  );

  return (
    <>
    <Navbar/>
    <section className="max-w-7xl mx-auto px-4 py-10">
      <div className="grid lg:grid-cols-4 gap-8 mt-60">
        {/* Sidebar */}
        <Sidebar
          selectedCategory={category}
          setSelectedCategory={setCategory}
        />

        {/* Products */}
        <div className="lg:col-span-3">
          {/* Search */}
          <div className="relative mb-8">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="text"
              placeholder="Search medicine..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full border rounded-lg py-3 pl-12 pr-4 outline-none focus:border-green-600"
            />
          </div>

          <h2 className="text-3xl font-bold mb-2">
            Available Medicines
          </h2>

          <p className="text-gray-500 mb-8">
            {filteredMedicines.length} Medicines Found
          </p>

          {/* Medicine Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {displayedMedicines.length > 0 ? (
              displayedMedicines.map((medicine) => (
                <MedicineCard
                  key={medicine.id}
                  medicine={medicine}
                />
              ))
            ) : (
              <div className="col-span-3 text-center py-20 text-gray-500 text-lg">
                No Medicines Found
              </div>
            )}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 mt-10 flex-wrap">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
                className="border px-4 py-2 rounded hover:bg-gray-100 disabled:opacity-50"
              >
                Prev
              </button>

              {[...Array(totalPages)].map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentPage(index + 1)}
                  className={`px-4 py-2 rounded ${
                    currentPage === index + 1
                      ? "bg-green-600 text-white"
                      : "border hover:bg-gray-100"
                  }`}
                >
                  {index + 1}
                </button>
              ))}

              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(currentPage + 1)}
                className="border px-4 py-2 rounded hover:bg-gray-100 disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    
    </section>
    <Footer/>
    </>
    

  );
};

export default Products;
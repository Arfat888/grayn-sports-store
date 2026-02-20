"use client";

import { useState } from "react"; // ✅ correct import
import Navbar from "../../components/Navbar";
import ProductCard from "@/app/components/ProductCard";
import ProductSidebar from "../../components/ProductSidebar";

// Dummy data for gloves
const wicketkeeping = [
  { id: 1, name: "Classic Players Edition Adult Wicketkeeping Glove - Maroon", type: "Classic", price: "79", image: "/images/w 1.jpg" },
  { id: 2, name: "Classic Players Edition Adult Wicketkeeping Glove", type: "Classic", price: "109", image: "/images/w 2.jpg" },
  { id: 3, name: "Classic Pro Performance Wicketkeeping Glove - Grey", type: "Classic", price: "169", image: "/images/w 3.jpg" },
  { id: 4, name: "Classic Pro Performance Wicketkeeping Glove - Black", type: "Classic", price: "159", image: "/images/w 4.jpg" },
  { id: 5, name: "Classic Pro Performance Wicketkeeping Glove-Green", type: "Classic", price: "129", image: "/images/w 5.jpg" },
  { id: 6, name: "Wicketkeeping Pro Performance Inner", type: "Inner", price: "75", image: "/images/w 6.jpg" },
  { id: 7, name: "Padded Chamois WicketKeeping Inner", type: "Inner", price: "129", image: "/images/w 7.jpg" },
  { id: 8, name: "Wicketkeeping Clads for Pads", type: "Pads", price: "199", image: "/images/w 8.jpg" },
  { id: 9, name: "GN150 Wicketkeeping Glove", type: "Classic", price: "99", image: "/images/w 9.jpg" },
];

// Categories for sidebar filter
const categories = ["All", "Classic", "Inner" , "Pads"];

export default function Wicketkeeper() {
  // ✅ useState properly
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Filter gloves based on selected category
  const filteredkeeping =
    selectedCategory === "All"
      ? wicketkeeping
      : wicketkeeping.filter(
          (g) => g.type.toLowerCase() === selectedCategory.toLowerCase()
        );

  return (
    <div className="min-h-screen bg-[#f5f5f0]">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-10">
        
        <p className="text-sm text-gray-500 mt-5 mb-2">
          Home · All WicketKeeping
        </p>

        {/* Heading */}
        <h1 className="text-5xl font-normal text-black mb-4">
          All Wicketkeeping
        </h1>

        {/* Description */}
        <p className="text-gray-600 max-w-xl leading-relaxed mb-10">
          Move with precision in cricket shoes and spikes from Gray-Nicolls. 
          Engineered for grip, comfort and durability, our cricket shoes support quick turns and powerful sprints. 
          Find cricket shoes built to perform in all match conditions.
        </p>

        {/* Main Layout */}
        <div className="flex gap-10">
          {/* Sidebar */}
          <ProductSidebar
            categories={categories}
            selected={selectedCategory}
            onSelect={setSelectedCategory}
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
          />

          {/* Products Grid */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {filteredkeeping.map((sho) => (
              <ProductCard key={sho.id} product={sho} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

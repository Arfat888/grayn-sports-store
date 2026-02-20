"use client";

import { useState } from "react"; // ✅ correct import
import Navbar from "../../components/Navbar";
import ProductCard from "@/app/components/ProductCard";
import ProductSidebar from "../../components/ProductSidebar";

// Dummy data for gloves
const Shoes = [
  { id: 1, name: "Revo Pro 3.0 Adult Spike Shoes", type: "pro", price: "179", image: "/images/s 1.jpg" },
  { id: 2, name: "Revo Pro 2.0 Spike Shoes - Adult", type: "pro", price: "199", image: "/images/s 2.jpg" },
  { id: 3, name: "Revo Pro 3.0 Spike Shoes - Adult", type: "Pro", price: "269", image: "/images/s 3.jpg" },
  { id: 4, name: "Revo Pro 3.0 Spike Shoes - Junior", type: "Beginners", price: "159", image: "/images/s 4.jpg" },
  { id: 5, name: "Revo Pro 1.0 Spike Adult Shoes", type: "Club", price: "129", image: "/images/s 5.jpg" },
  { id: 6, name: "Velocity 5.0 Spike Shoes - Adult", type: "Pro", price: "179", image: "/images/s 6.jpg" },
  { id: 7, name: "Players 3.0 Black Adult Spike Shoes", type: "Club", price: "129", image: "/images/s 7.jpg" },
  { id: 8, name: "Players 4.0 Adult Spike Shoes", type: "Beginners", price: "199", image: "/images/s 8.jpg" },
  { id: 9, name: "Revo Pro 2.0 Spike Shoes - Junior", type: "Beginners", price: "99", image: "/images/s 9.jpg" },
];

// Categories for sidebar filter
const categories = ["All", "Beginners", "Club", "Pro", "Womens"];

export default function BatShoes() {
  // ✅ useState properly
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Filter gloves based on selected category
  const filteredShoes =
    selectedCategory === "All"
      ? Shoes
      : Shoes.filter(
          (g) => g.type.toLowerCase() === selectedCategory.toLowerCase()
        );

  return (
    <div className="min-h-screen bg-[#f5f5f0]">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-10">
        
        <p className="text-sm text-gray-500 mt-5 mb-2">
          Home · All Shoes
        </p>

        {/* Heading */}
        <h1 className="text-5xl font-normal text-black mb-4">
          All Shoes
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
            {filteredShoes.map((sho) => (
              <ProductCard key={sho.id} product={sho} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

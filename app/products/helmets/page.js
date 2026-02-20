"use client";

import { useState } from "react"; // ✅ correct import
import Navbar from "../../components/Navbar";
import ProductCard from "@/app/components/ProductCard";
import ProductSidebar from "../../components/ProductSidebar";

// Dummy data for gloves
const battingHelmets = [
  { id: 1, name: "Ultimate 360 Cricket Helmet Senior", type: "Pro", price: "79", image: "/images/hel 1.jpg" },
  { id: 2, name: "Imperia 1.0 800 Junior Helmet", type: "Beginners", price: "99", image: "/images/hel 2.jpg" },
  { id: 3, name: "Thunder Junior Helmet", type: "Pro", price: "69", image: "/images/hel 3.jpg" },
  { id: 4, name: "GN400X Adult Helmet", type: "Club", price: "99", image: "/images/hel 4.jpg" },
  { id: 5, name: "Havoc 400X Women  Helmet", type: "Womens", price: "129", image: "/images/hel 5.jpg" },
  { id: 6, name: "GN400X Pro Helmet", type: "Pro", price: "159", image: "/images/hel 6.jpg" },
  { id: 7, name: "IGN400X Club Helmet", type: "Club", price: "129", image: "/images/hel 7.jpg" },
  { id: 8, name: "Fusion Junior Hemlemt", type: "Beginners", price: "199", image: "/images/hel 8.jpg" },
  { id: 9, name: "Classic Prestige Helmet - Junior", type: "Beginners", price: "99", image: "/images/hel 9.jpg" },
];

// Categories for sidebar filter
const categories = ["All", "Beginners", "Club", "Pro", "Womens"];

export default function CricketHelmets() {
  // ✅ useState properly
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Filter gloves based on selected category
  const filteredHelmets =
    selectedCategory === "All"
      ? battingHelmets
      : battingHelmets.filter(
          (g) => g.type.toLowerCase() === selectedCategory.toLowerCase()
        );

  return (
    <div className="min-h-screen bg-[#f5f5f0]">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-10">
        
        <p className="text-sm text-gray-500 mt-5 mb-2">
          Home · All Batting Helmets
        </p>

        {/* Heading */}
        <h1 className="text-5xl font-normal text-black mb-4">
          All Batting Helmets
        </h1>

        {/* Description */}
        <p className="text-gray-600 max-w-xl leading-relaxed mb-10">
          Stay protected and in control with high-performance batting helmets from Gray-Nicolls. 
          Designed for comfort and grip, our batting gloves offer superb feel and protection. 
          Choose batting gloves trusted by top players around the world.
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
            {filteredHelmets.map((hel) => (
              <ProductCard key={hel.id} product={hel} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

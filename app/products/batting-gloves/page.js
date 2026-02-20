"use client";

import { useState } from "react"; // ✅ correct import
import Navbar from "../../components/Navbar";
import ProductCard from "@/app/components/ProductCard";
import ProductSidebar from "../../components/ProductSidebar";

// Dummy data for gloves
const battingGloves = [
  { id: 1, name: "Havoc 1.0 700 Junior Batting Gloves", type: "Beginners", price: "79", image: "/images/gl 1.jpg" },
  { id: 2, name: "Imperia 1.0 800 Junior Batting Gloves", type: "Beginners", price: "99", image: "/images/gl 2.jpg" },
  { id: 3, name: "Thunder Junior Batting Gloves", type: "Pro", price: "69", image: "/images/gl 3.jpg" },
  { id: 4, name: "GN400X Adult Batting Gloves", type: "Club", price: "99", image: "/images/gl 4.jpg" },
  { id: 5, name: "Havoc 400X Women Batting Gloves", type: "Womens", price: "129", image: "/images/gl 5.jpg" },
  { id: 6, name: "GN400X Pro Batting Gloves", type: "Pro", price: "159", image: "/images/gl 6.jpg" },
  { id: 7, name: "IGN400X Club Batting Gloves", type: "Club", price: "129", image: "/images/gl 7.jpg" },
  { id: 8, name: "Fusion Junior Batting Gloves", type: "Beginners", price: "199", image: "/images/gl 8.jpg" },
  { id: 9, name: "Classic Prestige Batting Gloves - Junior", type: "Beginners", price: "99", image: "/images/gl 9.jpg" },
];

// Categories for sidebar filter
const categories = ["All", "Beginners", "Club", "Pro", "Womens"];

export default function CricketGlovesPage() {
  // ✅ useState properly
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Filter gloves based on selected category
  const filteredGloves =
    selectedCategory === "All"
      ? battingGloves
      : battingGloves.filter(
          (g) => g.type.toLowerCase() === selectedCategory.toLowerCase()
        );

  return (
    <div className="min-h-screen bg-[#f5f5f0]">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Breadcrumb */}
        <p className="text-sm text-gray-500 mt-5 mb-2">
          Home · All Batting Gloves
        </p>

        {/* Heading */}
        <h1 className="text-5xl font-normal text-black mb-4">
          All Batting Gloves
        </h1>

        {/* Description */}
        <p className="text-gray-600 max-w-xl leading-relaxed mb-10">
          Stay protected and in control with high-performance batting gloves from Gray-Nicolls. 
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
            {filteredGloves.map((glo) => (
              <ProductCard key={glo.id} product={glo} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

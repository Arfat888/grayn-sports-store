"use client";

import { useState } from "react"; // ✅ correct import
import Navbar from "../../components/Navbar";
import ProductCard from "@/app/components/ProductCard";
import ProductSidebar from "../../components/ProductSidebar";

// Dummy data for gloves
const battingArmour = [
  { id: 1, name: "Club Collection Cricket Thigh Pads", type: "club", price: "79", image: "/images/bod 1.jpg" },
  { id: 2, name: "Mini Pro Performance Armguard", type: "pro", price: "99", image: "/images/bod 2.jpg" },
  { id: 3, name: "Mini Soft Feel Armguard", type: "Pro", price: "69", image: "/images/bod 3.jpg" },
  { id: 4, name: "Pro Performance Upperbody Guard", type: "pro", price: "99", image: "/images/bod 4.jpg" },
  { id: 5, name: "Academy Cricket Thigh Pads", type: "Womens", price: "129", image: "/images/bod 5.jpg" },
  { id: 6, name: "All In One 360 Cricket Thigh Pads", type: "Pro", price: "159", image: "/images/bod 6.jpg" },
  { id: 7, name: "Pro Performance Upperbody Guardt", type: "Club", price: "129", image: "/images/bod 7.jpg" },
  { id: 8, name: "All In One Academy Cricket Thigh Pads", type: "Beginners", price: "199", image: "/images/bod 8.jpg" },
  { id: 9, name: "Abdo Pro Performance", type: "Beginners", price: "99", image: "/images/bod 9.jpg" },
];

// Categories for sidebar filter
const categories = ["All", "Beginners", "Club", "Pro", "Womens"];

export default function CricketHelmets() {
  // ✅ useState properly
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Filter gloves based on selected category
  const filteredArmour =
    selectedCategory === "All"
      ? battingArmour
      : battingArmour.filter(
          (g) => g.type.toLowerCase() === selectedCategory.toLowerCase()
        );

  return (
    <div className="min-h-screen bg-[#f5f5f0]">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-10">
        
        <p className="text-sm text-gray-500 mt-5 mb-2">
          Home · Body Armour
        </p>

        {/* Heading */}
        <h1 className="text-5xl font-normal text-black mb-4">
          Body Armour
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
            {filteredArmour.map((bod) => (
              <ProductCard key={bod.id} product={bod} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

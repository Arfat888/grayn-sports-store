"use client";
import { useState } from "react"; // ✅ correct import
import Navbar from "../../components/Navbar";
import ProductCard from "@/app/components/ProductCard";
import ProductSidebar from "../../components/ProductSidebar";

// Dummy data for pads
const batpads = [
  { id: 1, name: "GN200X Batting Pads", type: "Junior", price: "59", image: "/images/pad 1.jpg" },
  { id: 2, name: "PowerX Batting Pads", type: "Junior", price: "49", image: "/images/pad 2.jpg" },
  { id: 3, name: "GN500X Batting Pads", type: "Junior", price: "79", image: "/images/pad 3.jpg" },
  { id: 4, name: "Imperia 1.0 Pro Batting Pads", type: "Pro", price: "85", image: "/images/pad 4.jpg" },
  { id: 5, name: "Ventus 1.0 Pro Batting Pads", type: "Pro", price: "79", image: "/images/pad 5.jpg" },
  { id: 6, name: "Classic Select Batting Pads - Black", type: "Pro", price: "99.9", image: "/images/pad 6.jpg" },
  { id: 7, name: "Classic Select Batting Pads - Blue", type: "Club", price: "129", image: "/images/pad 7.jpg" },
  { id: 8, name: "Havoc 1.0 Batting Pads", type: "Beginners", price: "99.9", image: "/images/pad 8.jpg" },
  { id: 9, name: "GN250 Batting Pads", type: "Beginners", price: "89.9", image: "/images/pad 9.jpg" },
];

// Categories for sidebar filter
const categories = ["All", "Beginners", "Club", "Pro", "Womens"];

export default function BattingPadsPage() {
  // ✅ useState properly
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Filter pads based on selected category
  const filteredPads =
    selectedCategory === "All"
      ? batpads
      : batpads.filter((p) => p.type.toLowerCase() === selectedCategory.toLowerCase());

  return (
    <div className="min-h-screen bg-[#f5f5f0]">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Breadcrumb */}
        <p className="text-sm text-gray-500 mt-5 mb-2">
          Home · All Batting Pads
        </p>

        {/* Heading */}
        <h1 className="text-5xl font-normal text-black mb-4">
          All Batting Pads
        </h1>

        {/* Description */}
        <p className="text-gray-600 max-w-xl leading-relaxed mb-10">
          Protect your game with top-quality batting pads from Gray-Nicolls. 
          Engineered for comfort, fit, and maximum coverage, our batting pads support confident play at the crease. 
          Explore a wide range of batting pads built for all levels.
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
            {filteredPads.map((pads) => (
              <ProductCard key={pads.id} product={pads} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

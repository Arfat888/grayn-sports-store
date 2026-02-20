"use client";

import { useState } from "react";
import Navbar from "../../components/Navbar";
import ProductCard from "@/app/components/ProductCard";
import ProductSidebar from "../../components/ProductSidebar";

const batproducts = [
  { id: 1, name: "Legend Platinium Edition Adult Cricket Bat", type: "Beginners", price: "899", image: "/images/bat 1.jpeg" },
  { id: 2, name: "Classic Academy Cricket Bat - Infant", type: "Club", price: "319", image: "/images/bat 6.jpeg" },
  { id: 3, name: "Havoc 1.0 Pro Junior Cricket Bat", type: "Pro", price: "799", image: "/images/bat 7.jpg" },
  { id: 4, name: "Havoc 1.0 GN350 Women Cricket Bat", type: "Womens", price: "479", image: "/images/bat 4.jpeg" },
  { id: 5, name: "Havoc 1.3 Pro Adult Cricket Bat", type: "Pro", price: "699", image: "/images/bat 5.png" },
  { id: 6, name: "GEM 3.1 Player Edition Womens Cricket Bat", type: "Womens", price: "259", image: "/images/bat 8.jpg" },
  { id: 7, name: "Imperia 1.1 Pro Lite Adult Cricket Bat", type: "Pro", price: "759", image: "/images/bat 9.jpg" },
  { id: 8, name: "Fusion Players Edition Adult Cricket Bat", type: "Beginners", price: "499", image: "/images/bat 10.jpg" },
  { id: 9, name: "Classic Prestige Cricket Bat - Junior", type: "Beginners", price: "259", image: "/images/bat 11.jpg" },
];

const categories = ["All", "Beginners", "Club", "Pro", "Womens"];

export default function CricketBatsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Simple filtering
  const filteredProducts =
    selectedCategory === "All"
      ? batproducts
      : batproducts.filter((item) => item.type === selectedCategory);

  return (
    <div className="min-h-screen bg-[#f5f5f0]">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Breadcrumb */}
        <p className="text-sm text-gray-500 mt-5 mb-2">
          Home · All Cricket Bats
        </p>

        {/* Heading */}
        <h1 className="text-5xl font-normal text-black mb-4">
          All Cricket Bats
        </h1>

        {/* Description */}
        <p className="text-gray-600 max-w-xl leading-relaxed mb-10">
          Unleash your potential with expertly crafted cricket bats.
          Our bats combine innovation, balance and power for all playing styles.
          Whether you're professional or club level, find your perfect bat.
        </p>

        {/* Mobile Filter Button */}
        <div className="md:hidden mb-6">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="border border-black px-4 py-2 text-sm"
          >
            Filter
          </button>
        </div>

        {/* Layout */}
        <div className="flex gap-10">

          <ProductSidebar
            categories={categories}
            selected={selectedCategory}
            onSelect={setSelectedCategory}
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
          />

          {/* Products */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {filteredProducts.map((bat) => (
              <ProductCard key={bat.id} product={bat} />
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}

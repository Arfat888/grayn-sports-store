"use client";

import Image from "next/image";
import { useContext } from "react";
import { CartContext } from "@/app/context/CartContext"; // make sure the path is correct

export default function ProductCard({ product }) {
  const { addItem } = useContext(CartContext); // get addToCart function from context

  return (
    <div className="border border-gray-200 overflow-hidden shadow-sm hover:shadow-lg transition-shadow cursor-pointer bg-white group">

      {/* Product Image */}
      <div className="relative w-full h-64 overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          style={{ objectFit: "cover", transition: "transform 0.3s" }}
          className="group-hover:scale-105"
        />
      </div>

      {/* Product Info */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
        <p className="text-gray-600 mt-1">{product.type}</p>
        <p className="text-black font-bold mt-2"> £{product.price}</p>

        {/* Add to Cart Button */}
        <button
          onClick={() => addItem(product)} // add item to cart using context
          className="w-full border border-black text-black py-2 text-sm hover:bg-red-600 hover:text-white transition"
        >
          Add to Cart
        </button>
      </div>

    </div>
  );
}

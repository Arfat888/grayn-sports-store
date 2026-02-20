"use client";

import Link from "next/link";
import { Search, Heart, ShoppingCart } from "lucide-react";
import { useContext, useState } from "react";
import { CartContext } from "@/app/context/CartContext";

const Navbar = () => {
  const { cartItems , removeItem } = useContext(CartContext);
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <>
      <nav className="bg-[#f5f5f0] sticky top-0 z-50 border-b border-gray-300">
        {/* First Row - Logo, Search, Icons */}
        <div className="w-full px-4 md:px-6 py-4 border-b border-gray-200">
          <div className="max-w-[1400px] mx-auto flex items-center justify-between gap-4">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Link href="/Home">
                <div className="flex items-center gap-2 cursor-pointer">
                  <span className="text-[#c8102e] text-xl md:text-2xl font-extrabold tracking-wide">
                    GRAY-NICOLLS
                  </span>
                  <div className="w-8 h-1 bg-[#c8102e] rounded-full"></div>
                </div>
              </Link>
            </div>

            {/* Right Side */}
            <div className="flex items-center gap-2 md:gap-3">
              {/* Search Bar */}
              <div className="text-black relative hidden md:block">
                <input 
                  type="text" 
                  placeholder="I'm Looking For..." 
                  className="w-[180px] lg:w-[220px] px-3 py-2 pr-10 border border-gray-300 rounded text-sm font-medium focus:outline-none focus:border-[#c8102e] bg-white placeholder:text-gray-500 placeholder:font-normal"
                />
                <Search className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-600 w-4 h-4 cursor-pointer" />
              </div>

              {/* Heart Icon */}
              <button className="p-1.5 hover:text-[#c8102e] transition-colors">
                <Heart className="w-5 h-5 text-gray-800 stroke-[2.5]" />
              </button>

              {/* Login */}
              <Link href="/login">
                <button className="px-3 md:px-4 py-2 border-2 border-gray-800 text-gray-800 text-xs md:text-sm font-semibold rounded hover:bg-gray-800 hover:text-white transition-all whitespace-nowrap">
                  Log in
                </button>
              </Link>

              {/* Cart Button */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="flex items-center gap-1.5 px-2.5 md:px-3 py-2 border-2 border-[#c8102e] text-gray-800 rounded hover:bg-[#c8102e] hover:text-white transition-all"
              >
                <ShoppingCart className="w-4 h-4 stroke-[2.5]" />
                <span className="font-bold text-xs md:text-sm">{cartItems.length}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Second Row - Navigation Menu */}
        <div className="w-full px-4 md:px-6 py-3.5 overflow-x-auto">
          <div className="max-w-[1400px] mx-auto">
            <ul className="flex gap-3 md:gap-4 lg:gap-5 whitespace-nowrap text-[13px] md:text-sm lg:text-[15px]">
              <li>
                <Link href="/Home" className="text-gray-900 font-bold hover:text-[#c8102e] transition-colors tracking-wide">
                  NEW SEASON
                </Link>
              </li>
              <li>
                <Link href="/products/cricket-bats" className="text-gray-900 font-semibold hover:text-[#c8102e] transition-colors">
                  Cricket Bats
                </Link>
              </li>
              <li>
                <Link href="/products/batting-gloves" className="text-gray-900 font-semibold hover:text-[#c8102e] transition-colors">
                  Batting Gloves
                </Link>
              </li>
              <li>
                <Link href="/products/batting-pads" className="text-gray-900 font-semibold hover:text-[#c8102e] transition-colors">
                  Batting Pads
                </Link>
              </li>
              <li>
                <Link href="/products/helmets" className="text-gray-900 font-semibold hover:text-[#c8102e] transition-colors">
                  Helmets
                </Link>
              </li>
              <li>
                <Link href="/products/body-armour" className="text-gray-900 font-semibold hover:text-[#c8102e] transition-colors">
                  Body Armour
                </Link>
              </li>
              <li>
                <Link href="/products/shoes" className="text-gray-900 font-semibold hover:text-[#c8102e] transition-colors">
                  Shoes
                </Link>
              </li>
              <li>
                <Link href="/products/wicketkeeping" className="text-gray-900 font-semibold hover:text-[#c8102e] transition-colors">
                  Wicketkeeping
                </Link>
              </li>
              <li>
                <Link href="/products/luggage" className="text-gray-900 font-semibold hover:text-[#c8102e] transition-colors">
                  Luggage & Accessories
                </Link>
              </li>
              <li>
                <Link href="/products/clothing" className="text-gray-900 font-semibold hover:text-[#c8102e] transition-colors">
                  Clothing
                </Link>
              </li>
              <li>
                <Link href="/outlet" className="text-gray-900 font-semibold hover:text-[#c8102e] transition-colors">
                  Outlet
                </Link>
              </li>
              <li>
                <Link href="/clubshops" className="text-gray-900 font-semibold hover:text-[#c8102e] transition-colors">
                  Clubshops
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-gray-900 font-semibold hover:text-[#c8102e] transition-colors">
                  Blog
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* CART DRAWER */}
      {isCartOpen && (
        <>
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-black/40 z-40"
            onClick={() => setIsCartOpen(false)}
          />

          {/* Drawer */}
          <div className="fixed top-0 right-0 w-[380px] h-full bg-white z-50 shadow-2xl p-6 flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">Your Bag</h2>
              <button
                onClick={() => setIsCartOpen(false)}
                className="text-2xl font-bold text-gray-700"
              >
                ×
              </button>
            </div>

            {cartItems.length === 0 ? (
              <p className="text-gray-600">Your bag is empty.</p>
            ) : (
              <div className="flex-1 overflow-y-auto">
                {cartItems.map((item, index) => (
                  <div key={index} className="mb-4 border-b border-gray-200 pb-4 flex gap-4">
                    <div className="w-20 h-20 bg-gray-100 flex-shrink-0 rounded overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                      <button className="text-red-600 text-xs font-semibold mt-2 hover:underline text-left" onClick={()=>removeItem(item)}></button>
                    </div>
                    <div className="flex flex-col justify-between flex-1">
                      <p className="font-semibold text-gray-900 text-sm">{item.name}</p>
                      <p className="text-sm text-gray-600">£{item.price}</p>
                      <button
        onClick={() => removeItem(index)}
        className="text-red-600 text-xs font-semibold mt-2 hover:underline text-left"
      >
        Remove
      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Total + Checkout */}
            {cartItems.length > 0 && (
              <div className="mt-4 border-t border-gray-200 pt-4 flex flex-col gap-3">
                <p className="font-bold text-lg text-gray-900">
                  Total: £{cartItems.reduce((total, item) => total + Number(item.price), 0)}
                </p>
                <Link href="/checkout">
                  <button className="w-full bg-[#c8102e] text-white py-2 rounded font-semibold hover:bg-red-700 transition-colors">
                    Checkout
                  </button>
                </Link>
              </div>
            )}
          </div>
        </>
      )}
    </>
  );
};

export default Navbar;

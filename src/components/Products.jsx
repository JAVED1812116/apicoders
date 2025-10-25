import React, { useState } from "react";
import product1 from "../assets/product1.png"; 
import product2 from "../assets/product2.png"; 
import product3 from "../assets/product3.png"; 
import product4 from "../assets/product4.png"; 
import product5 from "../assets/product5.png"; 
import product6 from "../assets/product6.png"; 
export default function Products() {
  const categories = [
    "ALL",
    "Health Supreme",
    "CRM 365",
    "OSDA",
    "Marketplace E-Commerce Platform",
    "Sports Training App",
    "Fitness",
  ];

  const products = [
    { id: 1, title: "Health Supreme", category: "Health Supreme", img: product1 },
    { id: 2, title: "CRM 365", category: "CRM 365", img: product2 },
    { id: 3, title: "OSDA", category: "OSDA", img: product3 },
    { id: 4, title: "Marketplace E-Commerce Platform", category: "Marketplace E-Commerce Platform", img: product4 },
    { id: 5, title: "Sports Training App", category: "Sports Training App", img: product4 },
    { id: 6, title: "Fitness", category: "Fitness", img: product6 },
  ];

  const [selectedCategory, setSelectedCategory] = useState("ALL");

  const filteredProducts =
    selectedCategory === "ALL"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="products"
      className="relative py-16 bg-red-600 text-white overflow-hidden"
    >
      {/* Wavy Pattern Background */}
      <div className="absolute inset-0 opacity-30 bg-[url('https://www.transparenttextures.com/patterns/graphy.png')]"></div>

      <div className="relative max-w-7xl mx-auto px-6 z-10">
        {/* Title */}
        <h2 className="text-4xl font-bold text-center mb-10">Products</h2>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-sm font-medium transition-all duration-300 ${
                selectedCategory === cat
                  ? "text-white border-b-2 border-white"
                  : "text-gray-200 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((p) => (
            <div
              key={p.id}
              className="relative group bg-white rounded-lg overflow-hidden shadow-md transition-all duration-300 hover:shadow-2xl"
            >
              <img
                src={p.img}
                alt={p.title}
                className="w-full h-56 object-cover"
              />
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black bg-opacity-60 flex flex-col items-center justify-center text-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                <h3 className="text-xl font-bold text-white mb-2">
                  {p.title}
                </h3>
                <p className="text-gray-200 text-sm max-w-xs">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

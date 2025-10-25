import React from "react";
import { FaApple, FaGooglePlay } from "react-icons/fa";
import servicesImg from "../assets/mobile.png"; 
export default function PortfolioCaviar() {
  return (
    <section className="relative overflow-hidden text-white">
      {/* Curved Red Header */}
      <div className="absolute top-0 left-0 w-full h-32 bg-red-600 clip-curve z-10"></div>

      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center brightness-75"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=1740&q=80')",
        }}
      ></div>

      {/* Content */}
      <div className="relative z-20 max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between px-6 py-20 gap-10">
        {/* Left Text Section */}
        <div className="lg:w-1/2">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="bg-white text-black px-3 py-1 text-xs font-semibold rounded">
              iOS Development
            </span>
            <span className="bg-white text-black px-3 py-1 text-xs font-semibold rounded">
              Android Development
            </span>
            <span className="bg-white text-black px-3 py-1 text-xs font-semibold rounded">
              UI/UX Design
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Caviar - Order Food Delivery
          </h2>

          <p className="text-gray-200 mb-6 leading-relaxed">
            Get Food delivered from curated lists of local restaurants right at
            your fingertips with Caviar. Enjoy quality dining at home and make
            any night a special occasion.
          </p>

          {/* App Store Buttons */}
          <div className="flex gap-4 mb-6">
            <button className="flex items-center gap-2 bg-white text-black px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-200 transition">
              <FaApple className="text-lg" /> App Store
            </button>
            <button className="flex items-center gap-2 bg-white text-black px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-200 transition">
              <FaGooglePlay className="text-lg" /> Google Play
            </button>
          </div>

          <button className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-md font-semibold text-sm uppercase tracking-wide transition">
            View Case Study
          </button>
        </div>

        {/* Right Image Section */}
        <div className="lg:w-1/2 flex justify-center relative">
          <div className="relative">
            <div className="absolute inset-0 rounded-xl bg-black/30 blur-2xl"></div>
            <img
              src={servicesImg}
              alt="Caviar App"
              className="relative z-10 rounded-xl border border-white/20 shadow-xl w-80 hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </div>

      {/* Custom Clip Path for the Curve */}
      <style jsx>{`
        .clip-curve {
          clip-path: polygon(0 0, 100% 0, 100% 60%, 0 100%);
        }
      `}</style>
    </section>
  );
}

import React from "react";
import frontPhone from "../assets/mobile.png";
import backPhone from "../assets/mobile.png";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-[#0d0d0d]">
      {/* --- Red gradient curved background --- */}
      <div className="absolute inset-0">
        <svg
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 700"
          preserveAspectRatio="none"
        >
          <path
            fill="#E30613"
            d="M0,0 L1440,0 L1440,500 C1200,650 800,700 0,500 Z"
          />
          <path
            fill="#B80410"
            fillOpacity="0.7"
            d="M0,100 L1440,0 L1440,650 C1000,780 500,720 0,520 Z"
          />
        </svg>
      </div>

      {/* --- Content --- */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 lg:py-28 flex flex-col-reverse lg:flex-row items-center gap-12">
        {/* Left side - Phone images */}
        <div className="lg:w-1/2 flex justify-center relative">
          <img
            src={backPhone}
            alt="back phone"
            className="absolute w-44 sm:w-52 md:w-56 -left-10 top-10 rotate-[-8deg] z-0 drop-shadow-2xl"
          />
          <img
            src={frontPhone}
            alt="front phone"
            className="relative w-56 sm:w-64 md:w-72 z-10 drop-shadow-2xl"
          />
        </div>

        {/* Right side - Text content */}
        <div className="lg:w-1/2 text-center lg:text-left text-white">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-snug">
            Leading the Way in App <br />
            <span className="text-white">Development Innovation</span>
          </h1>
          <p className="mt-5 max-w-lg mx-auto lg:mx-0 text-gray-100 text-lg">
            We build Android & iOS Mobile Apps that cater all your business needs and take it on the next level.
          </p>

          <div className="mt-8">
            <button className="bg-gradient-to-b from-[#99000C] to-[#420006] px-8 py-3 rounded-md font-semibold text-white hover:opacity-90 transition shadow-lg">
              GET A FREE QUOTE
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

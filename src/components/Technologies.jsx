import React from "react";
import servicesImg from "../assets/cloud.png"; 
export default function Technologies() {
  return (
    <section id="technologies" className="relative py-20 bg-[#1a1a1a] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <h2 className="text-4xl font-bold text-center mb-12">Technologies</h2>

        {/* Content Section */}
        <div className="flex flex-col md:flex-row items-center gap-10">
          {/* Left Card */}
          <div className="bg-white text-gray-800 rounded-xl shadow-xl p-8 md:w-1/2 relative">
            <h3 className="text-2xl font-semibold">Cloud Solutions</h3>
            <p className="text-gray-600 mt-3 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus
              nisi libero, sollicitudin vel tempor sed, ullamcorper quis diam.
              Ut eros elit, luctus eu pulvinar a, lacinia a justo. Sed felis
              sapien, rutrum ut tempus quis, elementum eu dui.
            </p>

            {/* Bottom Accent Lines */}
            <div className="absolute bottom-6 left-8 flex gap-2">
              <div className="w-8 h-1 bg-red-600 rounded"></div>
              <div className="w-4 h-1 bg-red-600 rounded"></div>
            </div>
          </div>

          {/* Right Image */}
          <div className="md:w-1/2">
            <img
              src={servicesImg}
              alt="Cloud Solutions"
              className="w-full h-auto rounded-xl shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

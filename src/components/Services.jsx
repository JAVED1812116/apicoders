import React from "react";
import servicesImg from "../assets/mobile.png"; // update with your image path

export default function Services() {
  const items = [
    {
      title: "Custom Mobile Applications",
      desc: "iOS, Android and Wearable Apps",
    },
    {
      title: "Custom Web Development",
      desc: "Robust Webs, Progressive Web Apps",
    },
    {
      title: "Augmented Reality",
      desc: "Futuristic AR Apps",
    },
    {
      title: "Artificial Intelligence",
      desc: "Innovative AI & ML Solutions",
    },
    {
      title: "Blockchain Development",
      desc: "Custom Blockchain Solutions",
    },
    {
      title: "MVP Development",
      desc: "For Startups & Entrepreneurs",
    },
  ];

  return (
    <section id="services" className="relative overflow-hidden py-24">
      {/* --- Red Curved Background --- */}
      <div className="absolute inset-0 bg-[#E30613] rotate-[-3deg] scale-110 rounded-tr-[120px] rounded-br-[120px]"></div>
      <div className="absolute inset-0 bg-[#B80410] opacity-60 rotate-[-3deg] scale-110 rounded-tr-[120px] rounded-br-[120px]"></div>

      {/* --- Content --- */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center text-white">
        {/* Left Text Side */}
        <div>
          <h2 className="text-4xl font-extrabold mb-2">Our Services</h2>
          <p className="text-gray-100 mb-8 text-lg">
            Get to know about what we’re good at.
          </p>

          {/* Service Items */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {items.map((it, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white text-xl font-semibold shadow-md">
                  <span>✔</span>
                </div>
                <div>
                  <div className="font-semibold text-white">
                    {it.title}
                  </div>
                  <div className="text-sm text-gray-200">{it.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Illustration Side */}
        <div className="flex justify-center">
          <img
            src={servicesImg}
            alt="services illustration"
            className="w-full max-w-md drop-shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}

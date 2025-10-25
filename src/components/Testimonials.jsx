import React from "react";
import { FaQuoteLeft } from "react-icons/fa";

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden py-20 text-white">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center brightness-75"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1740&q=80')",
        }}
      ></div>

      {/* Red Overlay */}
      <div className="absolute inset-0 bg-red-700/90"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 flex flex-col lg:flex-row items-center lg:items-stretch gap-10">
        {/* Left Text Section */}
        <div className="lg:w-1/2 flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-white text-red-700 p-3 rounded-full text-xl">
              <FaQuoteLeft />
            </div>
            <p className="uppercase tracking-wide text-sm font-medium">
              Client Testimonials
            </p>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold leading-tight">
            What our clients <br /> are <span className="text-white">Saying.</span>
          </h2>
        </div>

        {/* Right Testimonial Card */}
        <div className="lg:w-1/2 bg-white text-gray-800 rounded-xl shadow-lg p-8 relative">
          <div className="flex items-center gap-4 mb-4">
            <img
              src="https://randomuser.me/api/portraits/women/65.jpg"
              alt="Scarlett Lawrence"
              className="w-16 h-16 rounded-full object-cover"
            />
            <div>
              <h4 className="font-semibold text-lg">Scarlett Lawrence</h4>
              <div className="w-16 h-1 bg-red-600 mt-1 rounded"></div>
            </div>
          </div>

          <p className="text-gray-700 text-sm leading-relaxed relative">
            <span className="text-red-600 text-xl mr-1">
              <FaQuoteLeft />
            </span>
            Thank you Team Appingine, you guys have a great understanding of
            what's current, and get things done very quickly compared to
            others. Reliable communication and qualitative suggestions on
            useful functionality during the planning stage made for a final
            product that surpassed expectations. Their project management is
            amazing — tight deadlines were reliably met without issue. Our
            strong recommendations if you’re looking for quality work.
          </p>

          {/* Bottom red dash decoration */}
          <div className="absolute bottom-4 right-8 flex gap-2">
            <div className="w-8 h-1 bg-red-600 rounded"></div>
            <div className="w-4 h-1 bg-red-600 rounded"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

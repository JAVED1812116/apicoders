import React from "react";
import { FaPhoneAlt } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 min-h-[550px]">
        {/* Left Side - Red Form Section */}
        <div className="bg-red-600 text-white flex flex-col justify-center px-8 py-10">
          <h5 className="uppercase text-sm font-semibold tracking-wide">LET’S TALK</h5>
          <h2 className="text-2xl md:text-3xl font-bold mt-2">
            Got an idea? Let’s get in touch!
          </h2>
          <p className="mt-3 text-sm md:text-base">
            Have queries? Not sure of your App Strategy? Discuss with us and we'll guide you
            the way forward.
          </p>

          <form className="mt-6 space-y-4">
            <input
              className="w-full p-3 rounded text-black placeholder-gray-500 focus:outline-none"
              placeholder="Your Name"
            />
            <input
              className="w-full p-3 rounded text-black placeholder-gray-500 focus:outline-none"
              placeholder="Email Address"
            />
            <input
              className="w-full p-3 rounded text-black placeholder-gray-500 focus:outline-none"
              placeholder="Phone"
            />
            <textarea
              className="w-full p-3 rounded text-black placeholder-gray-500 focus:outline-none"
              rows="5"
              placeholder="Message"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-red-800 to-red-700 text-white font-semibold py-3 rounded hover:opacity-90 transition"
            >
              LET’S GET IN TOUCH
            </button>
          </form>
        </div>
 
        {/* Right Side - Image + Contact Info */}
        <div
          className="relative flex flex-col justify-center items-center text-white bg-cover bg-center"
          style={{
            backgroundImage: "url('/public/contact-side-image.png')",
          }}
        >
          <div className="absolute inset-0 bg-black/60"></div>
          <div className="relative z-10 text-center px-6">
            <p className="text-sm md:text-base mb-4">
              Please submit your inquiry and our App Development Strategist will contact you shortly
            </p>
            <FaPhoneAlt className="mx-auto text-3xl mb-3" />
            <h3 className="text-xl md:text-2xl font-bold">+1-(800) 826 8018</h3>
            <p className="text-sm mt-1">info@appicoders.com</p>
          </div>
        </div>
      </div>
    </section>
  );
}

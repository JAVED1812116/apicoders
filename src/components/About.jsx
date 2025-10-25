import React from "react";

export default function About() {
  return (
    <section
      id="about"
      className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
    >
      {/* Left Side - Heading */}
      <div>
        <h2 className="text-4xl font-extrabold leading-snug text-[#1a1a1a]">
          <span className="text-[#E30613]">Appicoders</span> –{" "}
          <span className="text-[#E30613] font-extrabold">#1.</span> Mobile App
          & Web Development <br /> Company in USA
        </h2>
      </div>

      {/* Right Side - Paragraph + Button */}
      <div>
        <p className="text-gray-700 text-lg leading-relaxed">
          Welcome to <span className="font-semibold">Appicoders</span>, your
          trusted partner for expert mobile app and web development. With over{" "}
          <span className="font-semibold">10+ years</span> of experience, we
          specialize in designing, developing, and marketing cutting-edge
          solutions for all major mobile platforms, including Android, iOS, and
          Windows.
        </p>

        <button className="mt-8 bg-gradient-to-b from-[#99000C] to-[#420006] text-white font-semibold px-8 py-3 rounded-md shadow-lg hover:opacity-90 transition">
          READ MORE
        </button>
      </div>
    </section>
  );
}

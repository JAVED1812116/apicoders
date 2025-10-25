import React from 'react'
import { Link } from 'react-scroll'

export default function Navbar() {
  return (
    <header className="fixed w-full z-40 top-0 bg-hero-curve">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-brandRed to-deepRed rounded-full flex items-center justify-center text-white font-bold">A</div>
          <div className="text-white font-bold">Appicoders</div>
        </div>

        <nav className="hidden md:flex gap-6 items-center text-white">
          {['Home','About','Services','Portfolio','Technologies','Products','Contact'].map(s => (
            <Link key={s} to={s.toLowerCase()} smooth duration={600} offset={-80} className="cursor-pointer hover:underline">
              {s}
            </Link>
          ))}
          <a href="tel:+18008268018" className="ml-4 px-3 py-2 rounded-full bg-white text-red-700 font-semibold">+1 (800) 826-8018</a>
        </nav>

        {/* mobile menu placeholder */}
        <div className="md:hidden text-white">☰</div>
      </div>
    </header>
  )
}

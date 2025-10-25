import React, { useState } from 'react'
import { Link } from 'react-scroll'
import { FaBars, FaTimes } from 'react-icons/fa'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => setIsOpen(!isOpen)
  const closeMenu = () => setIsOpen(false)

  const menuItems = ['Home', 'About', 'Services', 'Portfolio', 'Technologies', 'Products', 'Contact']

  return (
    <header className="fixed w-full z-40 top-0 bg-hero-curve">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-brandRed to-deepRed rounded-full flex items-center justify-center text-white font-bold">A</div>
          <div className="text-white font-bold text-lg">Appicoders</div>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex gap-6 items-center text-white">
          {menuItems.map((s) => (
            <Link
              key={s}
              to={s.toLowerCase()}
              smooth
              duration={600}
              offset={-80}
              className="cursor-pointer hover:underline"
            >
              {s}
            </Link>
          ))}
          <a
            href="tel:+18008268018"
            className="ml-4 px-3 py-2 rounded-full bg-white text-red-700 font-semibold"
          >
            +1 (800) 826-8018
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button onClick={toggleMenu} className="md:hidden text-white text-2xl focus:outline-none">
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-hero-curve text-white flex flex-col items-center space-y-4 py-6 transition-all duration-300">
          {menuItems.map((s) => (
            <Link
              key={s}
              to={s.toLowerCase()}
              smooth
              duration={600}
              offset={-80}
              onClick={closeMenu}
              className="cursor-pointer hover:underline"
            >
              {s}
            </Link>
          ))}
          <a
            href="tel:+18008268018"
            className="mt-2 px-4 py-2 rounded-full bg-white text-red-700 font-semibold"
            onClick={closeMenu}
          >
            +1 (800) 826-8018
          </a>
        </div>
      )}
    </header>
  )
}

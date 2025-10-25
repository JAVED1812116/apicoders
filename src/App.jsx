import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Portfolio from './components/Portfolio'
import WhyChoose from './components/WhyChoose'
import Testimonials from './components/Testimonials'
import Technologies from './components/Technologies'
import Products from './components/Products'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="font-sans text-gray-800">
      <Navbar />
      <main className="w-full">
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <WhyChoose />
        <Testimonials />
        <Technologies />
        <Products />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

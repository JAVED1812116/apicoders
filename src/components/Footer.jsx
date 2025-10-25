import React from 'react'
export default function Footer(){
  return (
    <footer className="bg-gray-900 text-white py-10 mt-6">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brandRed rounded-full flex items-center justify-center">A</div>
            <div className="font-bold">Appicoders Inc.</div>
          </div>
          <p className="text-sm text-gray-300 mt-3">Contact: info@appicoders.com</p>
        </div>
        <div>
          <h4 className="font-semibold">About</h4>
          <ul className="mt-3 text-sm text-gray-300 space-y-1">
            <li>Home</li>
            <li>About Us</li>
            <li>Contact</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold">Services</h4>
          <ul className="mt-3 text-sm text-gray-300 space-y-1">
            <li>iPhone App Development</li>
            <li>Android App Development</li>
            <li>Web App Development</li>
          </ul>
        </div>
      </div>
    </footer>
  )
}

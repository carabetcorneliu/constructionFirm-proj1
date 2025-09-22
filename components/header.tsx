"use client"

import { useState } from "react"
import { Menu, X, Phone, Mail } from "lucide-react"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-lg fixed w-full top-0 z-50">
      {/* Top bar with contact info */}
      <div className="bg-slate-800 text-white py-2">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Phone className="w-4 h-4" />
              <span>(555) 123-4567</span>
            </div>
            <div className="flex items-center space-x-1">
              <Mail className="w-4 h-4" />
              <span>info@buildpro.com</span>
            </div>
          </div>
          <div className="hidden md:block">
            <span>Licensed & Insured • Free Estimates</span>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="text-2xl font-bold text-slate-800">
            Build<span className="text-orange-500">Pro</span>
          </div>

          {/* Desktop menu */}
          <div className="hidden md:flex space-x-8">
            <a href="#home" className="text-slate-700 hover:text-orange-500 transition-colors">
              Home
            </a>
            <a href="#services" className="text-slate-700 hover:text-orange-500 transition-colors">
              Services
            </a>
            <a href="#about" className="text-slate-700 hover:text-orange-500 transition-colors">
              About
            </a>
            <a href="#portfolio" className="text-slate-700 hover:text-orange-500 transition-colors">
              Portfolio
            </a>
            <a href="#contact" className="text-slate-700 hover:text-orange-500 transition-colors">
              Contact
            </a>
          </div>

          <button className="hidden md:block bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition-colors">
            Get Quote
          </button>

          {/* Mobile menu button */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 py-4 border-t">
            <div className="flex flex-col space-y-4">
              <a href="#home" className="text-slate-700 hover:text-orange-500 transition-colors">
                Home
              </a>
              <a href="#services" className="text-slate-700 hover:text-orange-500 transition-colors">
                Services
              </a>
              <a href="#about" className="text-slate-700 hover:text-orange-500 transition-colors">
                About
              </a>
              <a href="#portfolio" className="text-slate-700 hover:text-orange-500 transition-colors">
                Portfolio
              </a>
              <a href="#contact" className="text-slate-700 hover:text-orange-500 transition-colors">
                Contact
              </a>
              <button className="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition-colors w-full">
                Get Quote
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

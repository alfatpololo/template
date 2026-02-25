'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center cursor-pointer">
            <img 
              src="https://public.readdy.ai/ai/img_res/cc138aa2-e64b-4697-a3f2-57fc5a68f365.png" 
              alt="Coffee Shop Logo" 
              className="h-12 w-auto"
            />
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-[#3E2723] hover:text-[#6F4E37] transition-colors font-medium cursor-pointer">
              Home
            </Link>
            <a href="#about" className="text-[#3E2723] hover:text-[#6F4E37] transition-colors font-medium cursor-pointer">
              About
            </a>
            <a href="#menu" className="text-[#3E2723] hover:text-[#6F4E37] transition-colors font-medium cursor-pointer">
              Menu
            </a>
            <a href="#featured" className="text-[#3E2723] hover:text-[#6F4E37] transition-colors font-medium cursor-pointer">
              Featured
            </a>
            <a href="#gallery" className="text-[#3E2723] hover:text-[#6F4E37] transition-colors font-medium cursor-pointer">
              Gallery
            </a>
            <a href="#contact" className="text-[#3E2723] hover:text-[#6F4E37] transition-colors font-medium cursor-pointer">
              Contact
            </a>
            <button className="px-6 py-2 bg-[#6F4E37] text-white font-semibold rounded-full hover:bg-[#5a3d2b] transition-all duration-300 whitespace-nowrap cursor-pointer">
              Order Now
            </button>
          </div>

          <button 
            className="md:hidden w-10 h-10 flex items-center justify-center cursor-pointer"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <i className={`${isMenuOpen ? 'ri-close-line' : 'ri-menu-line'} text-2xl text-[#3E2723]`}></i>
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-gray-200 pt-4">
            <div className="flex flex-col gap-4">
              <Link 
                href="/" 
                className="text-[#3E2723] hover:text-[#6F4E37] transition-colors font-medium cursor-pointer"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <a 
                href="#about" 
                className="text-[#3E2723] hover:text-[#6F4E37] transition-colors font-medium cursor-pointer"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </a>
              <a 
                href="#menu" 
                className="text-[#3E2723] hover:text-[#6F4E37] transition-colors font-medium cursor-pointer"
                onClick={() => setIsMenuOpen(false)}
              >
                Menu
              </a>
              <a 
                href="#featured" 
                className="text-[#3E2723] hover:text-[#6F4E37] transition-colors font-medium cursor-pointer"
                onClick={() => setIsMenuOpen(false)}
              >
                Featured
              </a>
              <a 
                href="#gallery" 
                className="text-[#3E2723] hover:text-[#6F4E37] transition-colors font-medium cursor-pointer"
                onClick={() => setIsMenuOpen(false)}
              >
                Gallery
              </a>
              <a 
                href="#contact" 
                className="text-[#3E2723] hover:text-[#6F4E37] transition-colors font-medium cursor-pointer"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </a>
              <button 
                className="px-6 py-2 bg-[#6F4E37] text-white font-semibold rounded-full hover:bg-[#5a3d2b] transition-all duration-300 whitespace-nowrap cursor-pointer"
                onClick={() => setIsMenuOpen(false)}
              >
                Order Now
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

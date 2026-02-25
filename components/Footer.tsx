'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#3E2723] text-white py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <img 
              src="https://public.readdy.ai/ai/img_res/cc138aa2-e64b-4697-a3f2-57fc5a68f365.png" 
              alt="Coffee Shop Logo" 
              className="h-12 w-auto mb-4"
            />
            <p className="text-white/80 mb-4">
              Fresh Brew, Warm Moments
            </p>
            <p className="text-white/60 text-sm">
              Crafting exceptional coffee experiences since 2024
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-white/80 hover:text-white transition-colors cursor-pointer">
                  Home
                </Link>
              </li>
              <li>
                <Link href="#about" className="text-white/80 hover:text-white transition-colors cursor-pointer">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#menu" className="text-white/80 hover:text-white transition-colors cursor-pointer">
                  Menu
                </Link>
              </li>
              <li>
                <Link href="#contact" className="text-white/80 hover:text-white transition-colors cursor-pointer">
                  Contact
                </Link>
              </li>
              <li>
                <a 
                  href="https://readdy.ai/?ref=logo" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-white/80 hover:text-white transition-colors cursor-pointer"
                >
                  Made with Readdy
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Connect With Us</h3>
            <div className="flex gap-4 mb-6">
              <a
                href="https://instagram.com/yourcoffeeshop"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all duration-300 cursor-pointer"
              >
                <i className="ri-instagram-line text-xl"></i>
              </a>
              <a
                href="https://facebook.com/yourcoffeeshop"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all duration-300 cursor-pointer"
              >
                <i className="ri-facebook-fill text-xl"></i>
              </a>
              <a
                href="https://twitter.com/yourcoffeeshop"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all duration-300 cursor-pointer"
              >
                <i className="ri-twitter-x-line text-xl"></i>
              </a>
            </div>
            <p className="text-white/60 text-sm">
              123 Coffee Street, Downtown<br />
              City Center, ST 12345<br />
              +1 (555) 123-4567
            </p>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 text-center">
          <p className="text-white/60 text-sm">
            © 2024 Coffee Shop. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

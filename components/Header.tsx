"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-gradient-to-r from-amber-500 to-orange-500 shadow-md sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-4xl">🥭</span>
            <span className="text-2xl font-bold text-white">Golden Mango Farm</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            <Link href="/" className="text-white hover:text-amber-100 font-medium transition-colors">
              Home
            </Link>
            <Link href="/varieties" className="text-white hover:text-amber-100 font-medium transition-colors">
              Varieties
            </Link>
            <Link href="/about" className="text-white hover:text-amber-100 font-medium transition-colors">
              About
            </Link>
            <Link href="/contact" className="text-white hover:text-amber-100 font-medium transition-colors">
              Contact
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4">
            <Link href="/" className="block py-2 text-white hover:text-amber-100" onClick={() => setMobileMenuOpen(false)}>
              Home
            </Link>
            <Link href="/varieties" className="block py-2 text-white hover:text-amber-100" onClick={() => setMobileMenuOpen(false)}>
              Varieties
            </Link>
            <Link href="/about" className="block py-2 text-white hover:text-amber-100" onClick={() => setMobileMenuOpen(false)}>
              About
            </Link>
            <Link href="/contact" className="block py-2 text-white hover:text-amber-100" onClick={() => setMobileMenuOpen(false)}>
              Contact
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}

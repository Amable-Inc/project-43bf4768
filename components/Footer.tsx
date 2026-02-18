"use client";

import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thanks for subscribing with ${email}!`);
    setEmail("");
  };

  return (
    <footer className="bg-gradient-to-r from-amber-600 to-orange-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-4xl">🥭</span>
              <h3 className="text-xl font-bold">Golden Mango Farm</h3>
            </div>
            <p className="text-amber-100">
              Premium tropical mangoes grown with care and delivered fresh to your door.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/varieties" className="text-amber-100 hover:text-white transition-colors">Our Varieties</a></li>
              <li><a href="/about" className="text-amber-100 hover:text-white transition-colors">About Us</a></li>
              <li><a href="/contact" className="text-amber-100 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-xl font-bold mb-4">Newsletter</h3>
            <p className="text-amber-100 mb-4">Get mango updates and special offers!</p>
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                required
                className="px-4 py-2 rounded-lg text-gray-900 flex-1"
                aria-label="Email for newsletter"
              />
              <button
                type="submit"
                className="bg-white text-orange-600 px-6 py-2 rounded-lg font-semibold hover:bg-amber-50 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-amber-500 mt-8 pt-8 text-center text-amber-100">
          <p>&copy; 2024 Golden Mango Farm. All rights reserved. 🥭</p>
        </div>
      </div>
    </footer>
  );
}

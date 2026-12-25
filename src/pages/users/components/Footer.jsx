
import React from 'react'

function Footer() {
  const storedUser = JSON.parse(localStorage.getItem("user") || "null")
  const isLoggedIn = storedUser && storedUser.id

  return (
    <footer className="bg-neutral-950 text-white">

      <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20 py-14">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">

          {/* Brand */}
          <div className="max-w-xs">
            <h2 className="text-3xl font-black tracking-[0.2em]">
              SHOECRAFT
            </h2>

            <p className="text-gray-400 text-sm leading-7 mt-5">
              Step into your style with footwear made for your
              everyday journey. Discover comfort, quality and
              confidence in every step.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest mb-6">
              Explore
            </h3>

            <ul className="space-y-4 text-sm text-gray-400">
              <li>
                <a href="/" className="hover:text-white transition">Home</a>
              </li>
              <li>
                <a href="/collections" className="hover:text-white transition">Shop</a>
              </li>
              <li>
                <a href="/about" className="hover:text-white transition">About Us</a>
              </li>
              <li>
                <a href="/contact" className="hover:text-white transition">Contact</a>
              </li>
            </ul>
          </div>

          {/* Account */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest mb-6">
              Your Account
            </h3>

            <ul className="space-y-4 text-sm text-gray-400">

              {isLoggedIn ? (
                <>
                  <li>
                    <a href="/profile" className="hover:text-white transition">
                      My Account
                    </a>
                  </li>
                  <li>
                    <a href="/orders" className="hover:text-white transition">
                      My Orders
                    </a>
                  </li>
                  <li>
                    <a href="/collections" className="hover:text-white transition">
                      Browse Shoes
                    </a>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <a href="/login" className="hover:text-white transition">
                      Login
                    </a>
                  </li>
                  <li>
                    <a href="/register" className="hover:text-white transition">
                      Create Account
                    </a>
                  </li>
                  <li>
                    <a href="/collections" className="hover:text-white transition">
                      Browse Shoes
                    </a>
                  </li>
                </>
              )}

            </ul>
          </div>

          {/* Promise */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest mb-6">
              Our Promise
            </h3>

            <p className="text-gray-400 text-sm leading-7">
              We believe every step should feel right. Bringing
              together modern style, lasting comfort and quality
              footwear for every occasion.
            </p>

            <p className="text-white text-xs font-semibold tracking-widest mt-6">
              STYLE. COMFORT. CONFIDENCE.
            </p>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 mt-14 pt-7 flex flex-col sm:flex-row justify-between items-center gap-4">

          <p className="text-gray-500 text-xs text-center">
            © {new Date().getFullYear()} ShoeCraft. All rights reserved.
          </p>

          <p className="text-gray-500 text-xs tracking-wide">
            Made for every step.
          </p>

        </div>

      </div>

    </footer>
  )
}

export default Footer

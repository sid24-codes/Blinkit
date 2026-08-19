import React from "react";
import { socials } from "../assets/blinkitAssets/assets";
import {
  RiFacebookFill,
  RiTwitterXLine,
  RiLinkedinFill,
  RiThreadsLine,
} from "@remixicon/react";

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-12 pt-8 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Useful Links & Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-8 border-b border-gray-100">
          {/* Useful Links (4 Cols) */}
          <div className="lg:col-span-4">
            <h3 className="text-black font-extrabold text-lg mb-3">Useful Links</h3>
            <ul className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-sm text-gray-500 font-medium">
              <li className="hover:text-green-600 cursor-pointer">Blog</li>
              <li className="hover:text-green-600 cursor-pointer">Partner</li>
              <li className="hover:text-green-600 cursor-pointer">Recipes</li>
              <li className="hover:text-green-600 cursor-pointer">Privacy</li>
              <li className="hover:text-green-600 cursor-pointer">Franchise</li>
              <li className="hover:text-green-600 cursor-pointer">Bistro</li>
              <li className="hover:text-green-600 cursor-pointer">Terms</li>
              <li className="hover:text-green-600 cursor-pointer">Seller</li>
              <li className="hover:text-green-600 cursor-pointer">District</li>
              <li className="hover:text-green-600 cursor-pointer">FAQs</li>
              <li className="hover:text-green-600 cursor-pointer">Warehouse</li>
              <li className="hover:text-green-600 cursor-pointer">Ambulance</li>
              <li className="hover:text-green-600 cursor-pointer">Security</li>
              <li className="hover:text-green-600 cursor-pointer">Deliver</li>
              <li className="hover:text-green-600 cursor-pointer">Contact</li>
            </ul>
          </div>

          {/* Categories (8 Cols) */}
          <div className="lg:col-span-8">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-black font-extrabold text-lg">Categories</h3>
              <button className="text-sm font-bold text-green-600 hover:text-green-700 cursor-pointer">
                See all
              </button>
            </div>
            <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 text-xs sm:text-sm text-gray-500 font-medium">
              <li className="hover:text-green-600 cursor-pointer">Bath & Body</li>
              <li className="hover:text-green-600 cursor-pointer">Hair Care</li>
              <li className="hover:text-green-600 cursor-pointer">Skin & Face</li>
              <li className="hover:text-green-600 cursor-pointer">Beauty & Cosmetics</li>
              <li className="hover:text-green-600 cursor-pointer">Feminine Hygiene</li>
              <li className="hover:text-green-600 cursor-pointer">Baby Care</li>
              <li className="hover:text-green-600 cursor-pointer">Health & Pharma</li>
              <li className="hover:text-green-600 cursor-pointer">Vegetables & Fruits</li>
              <li className="hover:text-green-600 cursor-pointer">Atta, Rice & Dal</li>
              <li className="hover:text-green-600 cursor-pointer">Oil, Ghee & Masala</li>
              <li className="hover:text-green-600 cursor-pointer">Dairy, Bread & Eggs</li>
              <li className="hover:text-green-600 cursor-pointer">Bakery & Biscuits</li>
              <li className="hover:text-green-600 cursor-pointer">Chicken, Meat & Fish</li>
              <li className="hover:text-green-600 cursor-pointer">Chips & Namkeen</li>
              <li className="hover:text-green-600 cursor-pointer">Drinks & Juices</li>
              <li className="hover:text-green-600 cursor-pointer">Instant Food</li>
              <li className="hover:text-green-600 cursor-pointer">Sauces & Spreads</li>
              <li className="hover:text-green-600 cursor-pointer">Cleaners & Repellents</li>
              <li className="hover:text-green-600 cursor-pointer">Electronics</li>
              <li className="hover:text-green-600 cursor-pointer">Stationery</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright, App Links, Socials */}
        <div className="py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© Blink Commerce Private Limited, 2016-2026</p>

          <div className="flex flex-wrap items-center gap-3">
            <span className="font-bold text-gray-800">Download App:</span>
            <div className="flex items-center gap-2">
              <img
                className="h-8 w-auto rounded object-contain cursor-pointer"
                src={socials[0]}
                alt="App Store"
              />
              <img
                className="h-8 w-auto rounded object-contain cursor-pointer"
                src={socials[1]}
                alt="Google Play"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full bg-gray-900 text-white flex items-center justify-center hover:bg-green-600 transition cursor-pointer">
              <RiFacebookFill size={18} />
            </div>
            <div className="w-9 h-9 rounded-full bg-gray-900 text-white flex items-center justify-center hover:bg-green-600 transition cursor-pointer">
              <RiTwitterXLine size={18} />
            </div>
            <div className="w-9 h-9 rounded-full bg-gray-900 text-white flex items-center justify-center hover:bg-green-600 transition cursor-pointer">
              <RiLinkedinFill size={18} />
            </div>
            <div className="w-9 h-9 rounded-full bg-gray-900 text-white flex items-center justify-center hover:bg-green-600 transition cursor-pointer">
              <RiThreadsLine size={18} />
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="text-[11px] text-gray-400 leading-relaxed border-t border-gray-100 pt-4">
          “Blinkit” is owned & managed by "Blink Commerce Private Limited" and is not related, linked or interconnected in whatsoever manner or nature, to “GROFFR.COM”.
        </div>
      </div>
    </footer>
  );
};

export default Footer;

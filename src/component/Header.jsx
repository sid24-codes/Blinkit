import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  RiSearchLine,
  RiShoppingCartLine,
  RiArrowDownSFill,
  RiUser3Line,
} from "@remixicon/react";
import { useStore } from "../context/StoreContext";
import applogo from "../assets/blinkitAssets/app_logo.svg";

const Header = ({ setShowpopup, setCart }) => {
  const navigate = useNavigate();
  const { getTotalCartCount, getTotalCartAmount, setShowLogin, setShowCartDrawer } = useStore();

  const totalCount = getTotalCartCount();
  const totalAmount = getTotalCartAmount();

  const handleLoginClick = () => {
    if (setShowpopup) {
      setShowpopup(false);
      setShowpopup(true);
    } else {
      setShowLogin(true);
    }
  };

  const handleCartClick = () => {
    if (setCart) {
      setCart(true);
    } else if (setShowCartDrawer) {
      setShowCartDrawer(true);
    } else {
      navigate("/cart");
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Left Section: Logo & Location */}
        <div className="flex items-center gap-4 shrink-0">
          <Link to="/" className="flex items-center gap-2 group cursor-pointer">
            
            <span className="text-2xl font-black tracking-tight flex items-center select-none font-sans">
              <span className="text-[#F8CB46] text-3xl font-extrabold tracking-tighter">blink</span>
              <span className="text-[#0C831F] text-3xl font-extrabold tracking-tighter">it</span>
            </span>
          </Link>


          {/* Delivery Location - Hidden on small screens */}
          <div className="hidden lg:flex flex-col border-l border-gray-200 pl-4 py-1">
            <span className="text-xs font-black uppercase text-gray-800 tracking-wide">
              Delivery in 8 minutes
            </span>
            <button className="flex items-center text-xs text-gray-600 font-medium hover:text-green-700 transition">
              <span className="truncate max-w-45">GVJF+38W, Sangamvadi, Pune</span>
              <RiArrowDownSFill className="w-4 h-4 text-gray-500 shrink-0" />
            </button>
          </div>
        </div>

        {/* Center Section: Search Bar */}
        <div className="flex-1 max-w-2xl mx-2 md:mx-4">
          <div className="relative flex items-center w-full bg-gray-100 rounded-xl px-3.5 py-2.5 border border-gray-200 focus-within:border-green-500 focus-within:bg-white transition-all shadow-inner">
            <RiSearchLine className="w-5 h-5 text-gray-400 mr-2.5 shrink-0" />
            <input
              type="text"
              className="w-full bg-transparent outline-none text-sm text-gray-800 placeholder-gray-400 font-medium"
              placeholder="Search 'milk', 'chips', 'bread', 'cold drinks'..."
            />
          </div>
        </div>

        {/* Right Section: Login & Cart Actions */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Login Button */}
          <button
            onClick={handleLoginClick}
            className="text-sm font-semibold text-gray-800 hover:text-green-700 px-3 py-2 rounded-lg hover:bg-gray-100 transition flex items-center gap-1.5 cursor-pointer"
          >
            <RiUser3Line className="w-5 h-5 sm:hidden" />
            <span className="hidden sm:inline">Login</span>
          </button>

          {/* Cart Button */}
          <button
            onClick={handleCartClick}
            className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm transition shadow-sm cursor-pointer ${
              totalCount > 0
                ? "bg-green-600 hover:bg-green-700 text-white animate-pulse"
                : "bg-emerald-600 hover:bg-emerald-700 text-white"
            }`}
          >
            <RiShoppingCartLine className="w-5 h-5 shrink-0" />
            <div className="flex flex-col items-start text-left leading-tight">
              {totalCount > 0 ? (
                <>
                  <span className="text-xs text-green-100 font-medium">
                    {totalCount} {totalCount === 1 ? "item" : "items"}
                  </span>
                  <span className="font-extrabold text-sm">₹{totalAmount}</span>
                </>
              ) : (
                <span className="font-bold">My Cart</span>
              )}
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;

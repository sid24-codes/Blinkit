import React, { useRef } from "react";
import {
  RiArrowLeftSLine,
  RiArrowRightSLine,
  RiAddFill,
  RiSubtractLine,
} from "@remixicon/react";
import { useStore } from "../context/StoreContext";

export default function Content({
  products1 = [],
  products2 = [],
  products3 = [],
  products4 = [],
}) {
  const { addToCart, removeFromCart, getItemQuantity } = useStore();

  const slider1 = useRef(null);
  const slider2 = useRef(null);
  const slider3 = useRef(null);
  const slider4 = useRef(null);

  const scrollLeft = (slider) => {
    if (slider.current) {
      slider.current.scrollBy({ left: -400, behavior: "smooth" });
    }
  };

  const scrollRight = (slider) => {
    if (slider.current) {
      slider.current.scrollBy({ left: 400, behavior: "smooth" });
    }
  };

  const renderProductCategory = (title, products, sliderRef) => {
    if (!products || products.length === 0) return null;

    return (
      <div className="mb-10">
        {/* Category Title & See All link */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight">
            {title}
          </h2>
          <button className="text-sm sm:text-base text-green-600 font-bold hover:text-green-700 cursor-pointer transition">
            See all
          </button>
        </div>

        {/* Carousel Container */}
        <div className="relative group">
          {/* Scroll Left Button */}
          <button
            onClick={() => scrollLeft(sliderRef)}
            aria-label="Scroll left"
            className="hidden sm:flex absolute -left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 items-center justify-center rounded-full bg-white shadow-md border border-gray-100 text-gray-700 hover:bg-gray-50 transition cursor-pointer opacity-0 group-hover:opacity-100"
          >
            <RiArrowLeftSLine size={24} />
          </button>

          {/* Product Items Slider */}
          <div
            ref={sliderRef}
            className="flex gap-4 overflow-x-auto pb-4 pt-1 px-1 scroll-smooth scrollbar-hide snap-x snap-mandatory"
          >
            {products.map((product) => {
              const qty = getItemQuantity(product.id);

              return (
                <div
                  key={product.id}
                  className="flex w-44 sm:w-48 shrink-0 flex-col rounded-2xl border border-gray-200 bg-white p-3.5 shadow-xs hover:shadow-md transition snap-start group/card"
                >
                  {/* Product Image */}
                  <div className="h-36 sm:h-40 w-full flex items-center justify-center mb-2 overflow-hidden rounded-xl bg-gray-50/50 p-2">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="max-h-full max-w-full object-contain group-hover/card:scale-105 transition-transform duration-300"
                    />
                  </div>

                  {/* Delivery Time Badge */}
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-gray-700 bg-gray-100 px-2 py-0.5 rounded-md w-fit mb-2">
                    <img
                      className="h-3.5 w-3.5"
                      src={product.time}
                      alt="Delivery time icon"
                    />
                    <span>{product.requiretime}</span>
                  </div>

                  {/* Product Name */}
                  <h3 className="line-clamp-2 text-xs sm:text-sm font-semibold text-gray-800 h-10 leading-snug">
                    {product.name}
                  </h3>

                  {/* Quantity Unit */}
                  <p className="mt-1 text-xs text-gray-500 font-medium">
                    {product.quantity}
                  </p>

                  {/* Price & Add to Cart Controls */}
                  <div className="mt-auto flex items-center justify-between pt-3 border-t border-gray-100">
                    <p className="font-extrabold text-sm sm:text-base text-gray-900">
                      ₹{product.price}
                    </p>

                    {qty === 0 ? (
                      <button
                        onClick={() => addToCart(product.id)}
                        className="cursor-pointer rounded-lg border-2 border-green-600 px-3.5 py-1 text-xs font-black text-green-600 bg-green-50/50 hover:bg-green-600 hover:text-white transition shadow-2xs uppercase tracking-wider"
                      >
                        ADD
                      </button>
                    ) : (
                      <div className="flex items-center gap-2.5 rounded-lg bg-green-600 px-2.5 py-1 shadow-sm">
                        <button
                          onClick={() => removeFromCart(product.id)}
                          className="cursor-pointer text-white hover:opacity-80 transition"
                          aria-label="Decrease quantity"
                        >
                          <RiSubtractLine size={16} />
                        </button>

                        <span className="font-extrabold text-white text-xs sm:text-sm min-w-3 text-center">
                          {qty}
                        </span>

                        <button
                          onClick={() => addToCart(product.id)}
                          className="cursor-pointer text-white hover:opacity-80 transition"
                          aria-label="Increase quantity"
                        >
                          <RiAddFill size={16} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Scroll Right Button */}
          <button
            onClick={() => scrollRight(sliderRef)}
            aria-label="Scroll right"
            className="hidden sm:flex absolute -right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 items-center justify-center rounded-full bg-white shadow-md border border-gray-100 text-gray-700 hover:bg-gray-50 transition cursor-pointer opacity-0 group-hover:opacity-100"
          >
            <RiArrowRightSLine size={24} />
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {renderProductCategory("Dairy, Bread & Eggs", products1, slider1)}
      {renderProductCategory("Rolling paper & tobacco", products2, slider2)}
      {renderProductCategory("Snacks & Munchies", products3, slider3)}
      {renderProductCategory("Cold Drinks & Juices", products4, slider4)}
    </div>
  );
}

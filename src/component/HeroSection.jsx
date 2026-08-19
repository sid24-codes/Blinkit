import React from "react";
import framelogo from "../assets/blinkitAssets/Frame-1437256605-2-2.webp";
import pharmacy from "../assets/blinkitAssets/pharmacy-WEB.avif";
import pet from "../assets/blinkitAssets/pet_crystal_WEB-1.avif";
import baby from "../assets/blinkitAssets/baby_crystal_WEB-1.avif";

const HeroSection = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
      {/* Main Banner */}
      <div className="w-full rounded-2xl overflow-hidden shadow-xs hover:shadow-sm transition cursor-pointer mb-4">
        <img
          className="w-full h-auto object-cover max-h-72 sm:max-h-80"
          src={framelogo}
          alt="Blinkit Promotional Banner"
        />
      </div>

      {/* 3 Sub Banners */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        <div className="rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition cursor-pointer bg-white">
          <img
            className="w-full h-auto object-cover"
            src={pharmacy}
            alt="Pharmacy banner"
          />
        </div>
        <div className="rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition cursor-pointer bg-white">
          <img
            className="w-full h-auto object-cover"
            src={pet}
            alt="Pet care banner"
          />
        </div>
        <div className="rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition cursor-pointer bg-white">
          <img
            className="w-full h-auto object-cover"
            src={baby}
            alt="Baby care banner"
          />
        </div>
      </div>
    </div>
  );
};

export default HeroSection;

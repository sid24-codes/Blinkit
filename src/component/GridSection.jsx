import React from "react";

const GridSection = ({ items1 = [], items2 = [] }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-6">
      <div className="bg-white p-4 sm:p-6 rounded-3xl shadow-xs border border-gray-100 space-y-3">
        {/* Row 1 Categories */}
        <div className="grid grid-cols-5 sm:grid-cols-10 gap-2 sm:gap-3 overflow-x-auto pb-1 scrollbar-hide">
          {items1.map((item, index) => (
            <div
              key={`g1-${index}`}
              className="flex flex-col items-center justify-center p-1 hover:scale-105 transition cursor-pointer"
            >
              <img
                className="w-full h-auto max-h-24 sm:max-h-28 object-contain rounded-xl"
                src={item}
                alt={`category-${index}`}
              />
            </div>
          ))}
        </div>

        {/* Row 2 Categories */}
        <div className="grid grid-cols-5 sm:grid-cols-10 gap-2 sm:gap-3 overflow-x-auto pt-1 scrollbar-hide">
          {items2.map((item, index) => (
            <div
              key={`g2-${index}`}
              className="flex flex-col items-center justify-center p-1 hover:scale-105 transition cursor-pointer"
            >
              <img
                className="w-full h-auto max-h-24 sm:max-h-28 object-contain rounded-xl"
                src={item}
                alt={`category2-${index}`}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GridSection;
import React from "react";

export default function StatCard({ 
  icon = <i className="fa-solid fa-[#FF5B00] fa-newspaper text-3xl"></i>, 
  number = "50+", 
  label = "مقالة",
  className = "" 
}) {
  return (
    <div
      dir="rtl"
      className={`flex flex-col items-center justify-center gap-2 bg-[#181818] border border-white/5 rounded-3xl p-6 min-w-[160px] sm:min-w-[180px] text-center shadow-lg hover:border-white/10 transition-colors duration-300 select-none ${className}`}
    >
      {/* Icon Slot (renders <i> tag or SVG) */}
      <div className="text-[#FF5B00] text-3xl mb-1 flex items-center justify-center">
        {icon}
      </div>

      {/* Main Stat / Number */}
      <span className="text-[#FF5B00] text-3xl sm:text-4xl font-extrabold tracking-wide leading-none">
        {number}
      </span>

      {/* Label Text */}
      <span className="text-gray-400 text-sm sm:text-base font-medium">
        {label}
      </span>
    </div>
  );
}
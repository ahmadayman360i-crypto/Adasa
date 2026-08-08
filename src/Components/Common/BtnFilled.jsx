import React from "react";

export default function ExploreButton({ 
  text = " ", 
  onClick, 
  className = "" 
}) {
  return (
    <button
      dir="rtl"
      onClick={onClick}
      className={` w-fit group relative inline-flex items-center justify-center gap-3 bg-[#FF5B00] hover:bg-[#e05000] text-white font-bold text-base sm:text-lg px-8 py-3.5 rounded-full shadow-lg shadow-[#FF5B00]/20 transition-all duration-300 active:scale-95 focus:outline-none select-none ${className}`}
    >
      {/* Button Text */}
      <span>{text}</span>

      {/* Left-pointing Arrow (RTL direction indicator) */}
      <svg
        className="w-5 h-5 transition-transform duration-300 group-hover:-translate-x-1"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
        />
      </svg>
    </button>
  );
}
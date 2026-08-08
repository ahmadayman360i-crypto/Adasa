import React from "react";

export default function BtnOutlined({
  text = "اعرف المزيد",
  onClick,
  icon,
  className = "",
}) {
  return (
    <button
      dir="rtl"
      onClick={onClick}
      /* 
         Key changes for equal height:
         - Added `box-border`
         - Set vertical padding to `py-[13px]` to offset the 1px top + 1px bottom border (2px total)
         - Matched horizontal padding `px-8` and text size `text-base sm:text-lg`
      */
      className={`inline-flex items-center justify-center gap-2.5 bg-transparent border border-gray-600/60 hover:border-white text-white font-bold text-base sm:text-lg px-8 py-[13px] rounded-full transition-all duration-300 hover:bg-white/5 active:scale-95 focus:outline-none select-none box-border ${className}`}
    >
      {/* Icon Slot */}
      {icon ? (
        <span className="flex items-center justify-center">{icon}</span>
      ) : (
        <svg
          className="w-5 h-5 text-white"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z"
          />
        </svg>
      )}

      <span>{text}</span>
    </button>
  );
}
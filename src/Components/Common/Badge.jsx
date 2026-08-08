import React from "react";

export default function Badge({ text ="" }) {
  return (
    <>
      {/* CSS Animations embedded directly into the component */}
      <style>{`
        @keyframes dotAlternatingScale {
          0%, 100% {
            transform: scale(1);
            opacity: 0.8;
          }
          25% {
            transform: scale(1.5);
            opacity: 1;
          }
          50% {
            transform: scale(1);
            opacity: 0.8;
          }
          75% {
            transform: scale(0.6);
            opacity: 0.4;
          }
        }

        .animate-dot-1 {
          animation: dotAlternatingScale 2s ease-in-out infinite;
        }

        .animate-dot-2 {
          animation: dotAlternatingScale 2s ease-in-out infinite 1s;
        }
      `}</style>

      {/* Badge Container */}
      <div 
        dir="rtl" 
        className="inline-flex items-center gap-3 bg-[#23170a] border border-[#5a3818] rounded-full px-5 py-2 shadow-sm select-none w-fit"
      >
        {/* Badge Text */}
        

        {/* Dots Wrapper */}
        <div className="flex items-center gap-2">
          {/* Active / Scale-Up First Dot */}
          <span className="w-2.5 h-2.5 bg-[#FF5B00] rounded-full inline-block animate-dot-1" />

          {/* Secondary / Scale-Down Second Dot */}
          <span className="w-2.5 h-2.5 bg-[#5a3818] rounded-full inline-block animate-dot-2" />
       <span className="text-white text-xs sm:text-base leading-none">
          {text}
        </span>
        </div>
      </div>
    </>
  );
}
import React from 'react'

export default function ExpCard({
  title = 'إضاءة',
  count = 0,
  icon = 'fa-solid fa-sun',
  href = '#',
}) {
  return (
    <a
      href={href}
      dir="rtl"
      className="group block bg-[#141414] border border-neutral-800 hover:border-orange-500/40 rounded-[24px] p-6 text-right transition-all duration-300 hover:scale-[1.02] shadow-md w-full"
    >
      {/* Icon Badge Container */}
      <div className="flex justify-start mb-6">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-950/40 to-neutral-900/60 border border-orange-500/30 flex items-center justify-center text-orange-500 group-hover:scale-110 group-hover:border-orange-500/60 transition-all duration-300">
          <i className={`${icon} text-2xl`}></i>
        </div>
      </div>

      {/* Category Name */}
      <h3 className="text-white font-bold text-xl mb-1.5 group-hover:text-orange-500 transition-colors">
        {title}
      </h3>

      {/* Article Count */}
      <p className="text-neutral-500 text-sm font-medium">
        {count} مقالة
      </p>
    </a>
  )
}
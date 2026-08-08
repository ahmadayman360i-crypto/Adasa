import React from 'react'

export default function ArticleCard({ article }) {
  // Destructure values with fallback defaults
  const {
    title = "أساسيات إعدادات الكاميرا: مثلث التعريض الضوئي",
    description = "افهم العلاقة بين فتحة العدسة وسرعة الغالق وحساسية ISO للتحكم الكامل في صورك.",
    category = "تقنيات",
    readTime = "7 دقائق للقراءة",
    date = "8 يناير 2026",
    image = "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800",
    author = {
      name: "داود خالد",
      role: "مدرب تصوير",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150"
    },
    slug = "#"
  } = article || {}

  return (
    <article
      dir="rtl"
      className="group bg-[#141414] border border-neutral-800/80 rounded-[28px] overflow-hidden flex flex-col justify-between transition-all duration-300 hover:border-neutral-700 hover:shadow-xl max-w-sm w-full mx-auto"
    >
      {/* Top Image Section */}
      <div className="relative w-full h-52 sm:h-60 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Category Pill Tag */}
        <span className="absolute top-4 right-4 bg-black/60 backdrop-blur-md text-white text-xs font-semibold px-3.5 py-1.5 rounded-full border border-white/10">
          {category}
        </span>
      </div>

      {/* Content Section */}
      <div className="p-6 flex flex-col justify-between flex-1">
        {/* Date & Read Time */}
        <div>
          <div className="flex items-center gap-2 text-neutral-400 text-xs mb-3">
            <i className="fa-regular fa-clock text-xs"></i>
            <span>{readTime}</span>
            <span className="text-neutral-600">•</span>
            <span>{date}</span>
          </div>

          {/* Title */}
          <h3 className="text-white font-bold text-xl mb-2 leading-snug group-hover:text-neutral-200 transition-colors">
            {title}
          </h3>

          {/* Description */}
          <p className="text-neutral-400 text-sm leading-relaxed line-clamp-2">
            {description}
          </p>
        </div>

        {/* Footer: Author Info & Action Button */}
        <div className="flex items-center justify-between pt-5 mt-6 border-t border-neutral-800/60">
          {/* Action Arrow Button */}
          <a
            href={slug}
            aria-label="اقرأ المقال"
            className="w-10 h-10 rounded-full bg-orange-950/30 border border-orange-500/30 flex items-center justify-center text-orange-500 hover:bg-orange-500 hover:text-black transition-all duration-200"
          >
            <i className="fa-solid fa-chevron-left text-xs"></i>
          </a>

          {/* Author Details */}
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-white text-sm font-bold leading-tight">
                {author.name}
              </p>
              <p className="text-neutral-500 text-xs mt-0.5">
                {author.role}
              </p>
            </div>

            {/* Author Avatar */}
            <img
              src={author.avatar}
              alt={author.name}
              className="w-10 h-10 rounded-full object-cover ring-2 ring-neutral-800"
            />
          </div>
        </div>
      </div>
    </article>
  )
}
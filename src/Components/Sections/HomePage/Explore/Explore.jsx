import React from 'react'
import Badge from '../../../../Components/Common/Badge'
import ExpCard from './ExpCard'
import Content from '../../../../../db.json'

const categoryIcons = {
  "إضاءة": "fa-solid fa-sun",
  "بورتريه": "fa-solid fa-user",
  "مناظر طبيعية": "fa-solid fa-mountain-sun",
  "تقنيات": "fa-solid fa-camera",
  "معدات": "fa-solid fa-camera-retro",
}

export default function Explore({ title, description }) {
  const categories = Array.from(
    new Set((Content.posts || []).map((post) => post.category).filter(Boolean))
  ).map((category) => ({
    title: category,
    count: (Content.posts || []).filter((post) => post.category === category).length,
    icon: categoryIcons[category] || 'fa-solid fa-hashtag',
    href: `#${category.replace(/\s+/g, '-').toLowerCase()}`,
  }))

  return (
    <section className="bg-black">
  <div
      className="w-full max-w-4xl mx-auto text-center flex flex-col items-center justify-center py-10 px-4 sm:px-6 bg-black"
      dir="rtl"
    >
      {/* Badge Container */}
      <div className="mb-4 sm:mb-6">
        <Badge text="التصنيفات" />
      </div>

      {/* Main Title */}
      <h1 className="text-white text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight sm:leading-snug tracking-tight mb-3 sm:mb-4">
        {title || "استكشف حسب الموضوع"}
      </h1>

      {/* Subtitle / Description */}
      <p className="text-neutral-400 text-sm sm:text-base md:text-lg max-w-xl leading-relaxed">
        {description || "اعثر على محتوى مصمم حسب اهتماماتك"}
      </p>
    </div>

    {/* content */}
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-12">
      <div className="grid grid-cols-2 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {categories.map((category) => (
          <ExpCard key={category.title} {...category} />
        ))}
      </div>
    </div>

    </section>
  )
}
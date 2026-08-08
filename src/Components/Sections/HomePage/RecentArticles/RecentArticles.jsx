import React from 'react'
import posts from '../../../../../db.json'
import Badge from '../../../Common/Badge'
import BtnFilled from '../../../Common/BtnFilled'
import RecentCard from './RecentCard'

export default function RecentArticles() {
  const featuredPosts = (posts.posts || []).filter((post) => post.featured).slice(0, 3)

  return (
    <section className="bg-black px-4 sm:px-6 py-8 md:py-10 md:px-64 ">
      {/* Header Container */}
      <div className="header pb-8" dir="rtl">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="flex flex-col items-start gap-2 sm:gap-3">
            <Badge text="مميز" />

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
              مقالات مختارة
            </h2>

            <p className="text-gray-400 text-sm md:text-base">
              محتوى منتقى لبدء رحلة تعلمك
            </p>
          </div>

          <div className="shrink-0">
            <BtnFilled text="عرض الكل" />
          </div>
        </div>
      </div>

      {/* Cards Grid Section */}
      <div dir="rtl">
        <div className="cards grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredPosts.map((post) => (
            <RecentCard key={post.id} article={post} />
          ))}
        </div>
      </div>
    </section>
  )
}
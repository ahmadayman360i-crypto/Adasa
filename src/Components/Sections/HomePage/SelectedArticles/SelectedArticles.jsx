import React from 'react'
import Badge from '../../../Common/Badge'
import BtnFilled from '../../../Common/BtnFilled'
import SAcard from './SAcard/SAcard'
import posts from '../../../../../db.json'

export default function SelectedArticles() {
  const featuredPosts = (posts.posts || []).filter((post) => post.featured).slice(0, 3)

  return (
    <section className="bg-black px-4 sm:px-6 py-8 md:py-10 md:px-16 ">
      <div className="max-w-7xl m-auto">
        <div className="header pb-6">
          <div
            className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 bg-black"
            dir="rtl"
          >
            <div className="flex flex-col gap-2 sm:gap-3">
              <Badge text="الأحدث " />

              <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold text-white pt-5">
               أحدث المقالات
              </h2>

              <p className="text-gray-400 text-sm md:text-base">
             محتوى جديد طازج من المطبعة
              </p>
            </div>

            <BtnFilled text="عرض جميع المقالات" />
          </div>
        </div>

        <div className="cards space-y-6">
          {featuredPosts.map((post) => (
            <SAcard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  )
}

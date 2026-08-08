import React from 'react'
import imgtest from '../../../../../assets/testcover.jpeg'

export default function SAcard({ post }) {
  if (!post) return null

  const image = post.image || imgtest
  const avatar = post.author?.avatar || imgtest

  return (
    <article
      dir="rtl"
      className="group relative flex flex-col-reverse gap-y-0 md:flex-row-reverse bg-[#141414] border border-orange-500/20 rounded-4xl overflow-hidden transition-all duration-300 hover:border-orange-500/40 max-w-7xl w-full mx-auto shadow-2xl">
      <div className="flex flex-col justify-between p-8 sm:p-10 md:p-12 w-full md:w-1/2">
        <div>
          <div className="flex items-center gap-3 mb-6">
            <span className="text-orange-500 text-sm font-semibold bg-orange-500/10 border border-orange-500/30 px-4 py-1.5 rounded-full">
              {post.category}
            </span>
            <span className="flex items-center gap-2 text-gray-400 text-sm md:text-base">
              <i className="fa-regular fa-clock text-xs"></i>
              {post.readTime}
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-orange-500 mb-4 leading-snug">
            {post.title}
          </h2>

          <p className="text-gray-400 text-base md:text-lg leading-relaxed">
            {post.excerpt}
          </p>
        </div>

        <div className="flex items-center justify-between pt-8 mt-8 border-t border-neutral-800/60">
          <a
            href="#"
            className="flex items-center gap-2.5 text-orange-500 font-bold text-base md:text-lg hover:gap-3.5 transition-all duration-200"
          >
            <i className="fa-solid fa-arrow-left text-sm md:text-base"></i>
            اقرأ المقال
          </a>

          <div className="flex items-center gap-3.5">
            <div className="text-right">
              <p className="text-white text-base md:text-lg font-bold leading-tight">
                {post.author?.name}
              </p>
              <p className="text-gray-500 text-xs md:text-sm mt-0.5">
                {post.date}
              </p>
            </div>

            <div className="relative">
              <img
                src={avatar}
                alt={post.author?.name}
                className="w-12 h-12 md:w-14 md:h-14 rounded-full object-cover ring-2 ring-neutral-800"
              />
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-orange-500 rounded-full border-2 border-[#141414]"></span>
            </div>
          </div>
        </div>
      </div>

      <div className="relative w-full md:w-1/2  shrink-0 overflow-hidden ">
        <img
          src={image}
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <span className="absolute top-5 right-5 flex items-center gap-2 bg-linear-to-r from-amber-500 to-orange-500 text-white text-xs md:text-sm font-bold px-4 py-2 rounded-full shadow-lg">
          <i className="fa-solid fa-star text-xs"></i>
          مميز
        </span>
      </div>
    </article>
  )
}
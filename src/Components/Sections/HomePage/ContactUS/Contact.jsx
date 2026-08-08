import React from 'react'

const avatar1 = 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
const avatar2 = 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
const avatar3 = 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault()
  }

  return (
    <section className='bg-black'>
 <div className="w-full max-w-4xl mx-auto px-4 py-8 bg-black" dir="rtl ">
      <div className="relative bg-[#141414] border border-neutral-800/80 rounded-[32px] p-8 sm:p-12 md:p-16 text-center shadow-2xl overflow-hidden">
        
        {/* Top Mail Icon Badge */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-2xl bg-orange-600 flex items-center justify-center text-white shadow-lg shadow-orange-600/30">
            <i className="fa-regular fa-envelope text-2xl"></i>
          </div>
        </div>

        {/* Main Heading */}
        <h2 className="text-white text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 leading-snug">
          اشترك في <span className="text-orange-500">نشرتنا الإخبارية</span>
        </h2>

        {/* Subtitle / Description */}
        <p className="text-neutral-400 text-sm sm:text-base md:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
          احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني
        </p>

        {/* Subscription Form */}
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-xl mx-auto mb-8">
          <input
            type="email"
            required
            placeholder="أدخل بريدك الإلكتروني"
            className="w-full sm:flex-1 bg-black/60 border border-neutral-800 rounded-2xl px-5 py-3.5 text-white placeholder:text-neutral-500 text-sm sm:text-base text-right outline-none focus:border-orange-500/50 transition-all duration-200"
          />

          <button
            type="submit"
            className="w-full sm:w-auto bg-orange-600 hover:bg-orange-500 text-white font-bold px-8 py-3.5 rounded-2xl text-sm sm:text-base transition-all duration-200 shrink-0 shadow-lg shadow-orange-600/20 active:scale-95"
          >
            اشترك الآن
          </button>
        </form>

        {/* Footer Info / Social Proof */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-xs sm:text-sm text-neutral-400">
          
          {/* Avatar Stack */}
          <div className="flex items-center -space-x-2 space-x-reverse">
            <img
              src={avatar3}
              alt="المشترك 3"
              className="w-8 h-8 rounded-full border-2 border-[#141414] object-cover"
            />
            <img
              src={avatar2}
              alt="المشترك 2"
              className="w-8 h-8 rounded-full border-2 border-[#141414] object-cover"
            />
            <img
              src={avatar1}
              alt="المشترك 1"
              className="w-8 h-8 rounded-full border-2 border-[#141414] object-cover"
            />
          </div>

          <span>انضم لـ <strong className="text-white font-bold">+10,000</strong> مصور</span>
          <span className="text-neutral-600">•</span>
          <span>بدون إزعاج</span>
          <span className="text-neutral-600">•</span>
          <span>إلغاء الاشتراك في أي وقت</span>

        </div>

      </div>
    </div>
        
    </section>
   
  )
}
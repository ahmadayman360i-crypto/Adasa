function Footer(){
    return(
        <>
        <footer class="w-full bg-[#111111] border-t border-white/5 pt-12 pb-6 px-4 sm:px-8 lg:px-16">
    <div class="max-w-7xl mx-auto">
      
      {/* <!-- Top Section: 4 Column Grid --> */}
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
        
        {/* <!-- Column 1 (Far Right in RTL): Brand Info & Socials --> */}
        <div class="flex flex-col gap-4">
          {/* <!-- Logo & Brand Name --> */}
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 bg-[#FF5B00] rounded-xl flex items-center justify-center text-white font-extrabold text-xl shadow-md">
              ع
            </div>
            <span class="text-white text-2xl font-bold">عدسة</span>
            
          </div>
          {/* <!-- Brand Description --> */}
          <p class="text-gray-400 text-sm leading-relaxed max-w-xs">
            مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونشائح عملية لتطوير مهاراتكم.
          </p>
          {/* <!-- Social Icons --> */}
          <div class="flex items-center gap-2.5 pt-2">
            <a href="#" class="w-9 h-9 rounded-lg bg-[#1a1a1a] hover:bg-[#FF5B00] text-gray-400 hover:text-white border border-white/5 flex items-center justify-center transition-all duration-200">
              <i class="fa-brands fa-youtube text-sm"></i>
            </a>
            <a href="#" class="w-9 h-9 rounded-lg bg-[#1a1a1a] hover:bg-[#FF5B00] text-gray-400 hover:text-white border border-white/5 flex items-center justify-center transition-all duration-200">
              <i class="fa-brands fa-linkedin-in text-sm"></i>
            </a>
            <a href="#" class="w-9 h-9 rounded-lg bg-[#1a1a1a] hover:bg-[#FF5B00] text-gray-400 hover:text-white border border-white/5 flex items-center justify-center transition-all duration-200">
              <i class="fa-brands fa-github text-sm"></i>
            </a>
            <a href="#" class="w-9 h-9 rounded-lg bg-[#1a1a1a] hover:bg-[#FF5B00] text-gray-400 hover:text-white border border-white/5 flex items-center justify-center transition-all duration-200">
              <i class="fa-brands fa-x-twitter text-sm"></i>
            </a>
          </div>
        </div>

        {/* <!-- Column 2: Explore (استكشف) --> */}
        <div>
          <div class="flex items-center gap-2 mb-4">
             <span class="w-5 h-[2px] bg-[#FF5B00] inline-block"></span>
            <h3 class="text-white font-bold text-base">استكشف</h3>
           
          </div>
          <ul class="space-y-3 text-sm text-gray-400">
            <li><a href="#" class="hover:text-[#FF5B00] transition-colors">الرئيسية</a></li>
            <li><a href="#" class="hover:text-[#FF5B00] transition-colors">المدونة</a></li>
            <li><a href="#" class="hover:text-[#FF5B00] transition-colors">من نحن</a></li>
          </ul>
        </div>

        {/* <!-- Column 3: Categories (التصنيفات) --> */}
        <div>
          <div class="flex items-center gap-2 mb-4">
            <span class="w-5 h-[2px] bg-[#FF5B00] inline-block"></span>
            <h3 class="text-white font-bold text-base">التصنيفات</h3>
          </div>
          <ul class="space-y-3 text-sm text-gray-400">
            <li><a href="#" class="hover:text-[#FF5B00] transition-colors">إضاءة</a></li>
            <li><a href="#" class="hover:text-[#FF5B00] transition-colors">بورتريه</a></li>
            <li><a href="#" class="hover:text-[#FF5B00] transition-colors">مناظر طبيعية</a></li>
            <li><a href="#" class="hover:text-[#FF5B00] transition-colors">تقنيات</a></li>
          </ul>
        </div>

        {/* <!-- Column 4 (Far Left in RTL): Newsletter Subscription --> */}
        <div class="flex flex-col gap-3">
          <div class="flex items-center gap-2 mb-1">
            <span class="w-5 h-[2px] bg-[#FF5B00] inline-block"></span>
            <h3 class="text-white font-bold text-base">ابقى على اطلاع</h3>
          </div>
          <p class="text-gray-400 text-xs leading-relaxed">
            اشترك للحصول على أحدث المقالات والتحديثات.
          </p>
          <form class="flex flex-col gap-3 mt-1" onsubmit="event.preventDefault();">
            <input 
              type="email" 
              placeholder="أدخل بريدك الإلكتروني" 
              class="w-full bg-[#181818] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#FF5B00] transition-colors"
            />
            <button 
              type="submit" 
              class="w-full bg-[#FF5B00] hover:bg-[#e05000] text-white font-bold py-2.5 rounded-xl text-sm shadow-lg shadow-[#FF5B00]/20 transition-all duration-200 active:scale-98">
              اشترك
            </button>
          </form>
        </div>

      </div>

      {/* <!-- Bottom Bar Divider --> */}
      <div class="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
        {/* <!-- Copyright Text --> */}
        <p class="flex items-center gap-1">
          © 2026 عدسة. صنع بكل 
          <span class="text-[#FF5B00]">🧡</span> 
          جميع الحقوق محفوظة.
        </p>

        {/* <!-- Legal Links --> */}
        <div class="flex items-center gap-6">
          <a href="#" class="hover:text-gray-300 transition-colors">سياسة الخصوصية</a>
          <a href="#" class="hover:text-gray-300 transition-colors">شروط الخدمة</a>
        </div>
      </div>

    </div>
  </footer>
        </>
    )
}
export default Footer
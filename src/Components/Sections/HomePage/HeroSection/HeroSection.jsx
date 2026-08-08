import Badge from '../../../Common/Badge'
import BtnFilled from '../../../Common/BtnFilled'
import BtnOutlined from '../../../Common/StrockBtn'
import StatCard from '../../../Common/StatCard'
import bg from '../../../../assets/Grid.png'


function HeroSection() {
    return (
        <>
          <section className="bg-black bg-cover bg-center bg-no-repeat bg-opacity-50 py-12 px-4 flex flex-col items-center justify-center text-center min-h-screen gap-2"
          style={{ backgroundImage: `url(${bg})` }}>
           
      <div className="flex flex-col items-center max-w-4xl w-full">
        
        {/* Badge Wrapper */}
        <div className="mb-6">
          <Badge text="مرحباً بك في عدسة" />
        </div>

        {/* Text Container */}
        <div className="max-w-3xl mb-8">
          <h1 className="text-3xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight">
            اكتشف <span className="text-[#FF5B00]">فن</span> <br /> 
            التصوير الفوتوغرافي
          </h1>
          
          <p className="mt-4 text-gray-400 text-base sm:text-xl lg:text-2xl max-w-xl mx-auto leading-relaxed">
            انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
          </p>
        </div>

        {/* Buttons Container */}
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <BtnFilled text="استكشف المقالات" />
          <BtnOutlined text="اعرف المزيد"  />

        </div>
 <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 w-full m-5">
  <StatCard 
    icon={<i className="fa-solid fa-newspaper text-3xl"></i>} 
    number="50+" 
    label="مقالة" 
  />

  <StatCard 
    icon={<i className="fa-solid fa-users"></i>} 
    number="+10ألف" 
    label="قارئ" 
  />

  <StatCard 
    icon={<i className="fa-solid fa-folder-open"></i>} 
    number="4" 
    label="تصنيفات" 
  />

  <StatCard 
    icon={<i className="fa-solid fa-pen-nib"></i>} 
    number="6" 
    label="كاتب" 
  />
</div>
      </div>
    </section>




        </>
    )
}
export default HeroSection
import { useState } from "react";
import { NavLink  } from "react-router-dom";
import logo from '../../..//assets/AdasaLogo.png'
function NavBar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full bg-[#161616] border-b border-white/5. sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-8 h-20 flex items-center justify-between">

        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 flex items-center justify-center text-[#FF5B00]">
           <img src={logo} alt="Logo" className="w-100 h-auto" />
          </div>

          <div className="flex flex-col">
            <span className="text-white text-xl font-bold">عدسة</span>
            <span className="text-[#FF5B00] text-[11px]">
              عالم التصوير الفوتوغرافي
            </span>
          </div>
        </a>

        {/* Desktop Menu */}
      <div className="hidden lg:flex bg-[#212121] border border-white/10 rounded-full p-1.5 items-center gap-1">
  <NavLink
    to="/HomePage"
    className={({ isActive }) =>
      `text-sm transition-all duration-200 px-5 py-2 ${
        isActive
          ? "bg-[#FF5B00] text-white font-bold rounded-full shadow-md"
          : "text-gray-300 hover:text-white font-medium rounded-full"
      }`
    }
  >
    الرئيسية
  </NavLink>

  <NavLink
    to="/"
    className={({ isActive }) =>
      `text-sm transition-all duration-200 px-5 py-2 ${
        isActive
          ? "bg-[#FF5B00] text-white font-bold rounded-full shadow-md"
          : "text-gray-300 hover:text-white font-medium rounded-full"
      }`
    }
  >
    المدونة
  </NavLink>

  <NavLink
    to="/"
    className={({ isActive }) =>
      `text-sm transition-all duration-200 px-5 py-2 ${
        isActive
          ? "bg-[#FF5B00] text-white font-bold rounded-full shadow-md"
          : "text-gray-300 hover:text-white font-medium rounded-full"
      }`
    }
  >
    من نحن
  </NavLink>
</div>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-5">
          <button
            className="text-gray-400 hover:text-white"
            aria-label="Search"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <circle cx="11" cy="11" r="8" />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-4.35-4.35"
              />
            </svg>
          </button>

          <a
            href="#"
            className="bg-[#FF5B00] hover:bg-[#E05000] text-white text-sm font-bold px-6 py-2.5 rounded-full transition"
          >
            ابدأ القراءة
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-white"
          aria-label="Toggle menu"
        >
          {isOpen ? (
            <svg
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 6L18 18M6 18L18 6"
              />
            </svg>
          ) : (
            <svg
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-[#1b1b1b] border-t border-white/10">
          <div className="flex flex-col px-6 py-5 gap-5">

            <a href="#" className="text-white">
              الرئيسية
            </a>

            <a href="#" className="text-white">
              من نحن
            </a>

            <a href="#" className="text-white">
              المدونة
            </a>

            <button className="text-right text-white">
              بحث
            </button>

            <a
              href="#"
              className="bg-[#FF5B00] text-center text-white py-3 rounded-full"
            >
              ابدأ القراءة
            </a>

          </div>
        </div>
      )}
    </header>
  );
}

export default NavBar;
import { useState } from "react";

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full bg-gray-900 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        {/* LOGO */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-lg">
            <i className="fa-solid fa-car text-orange-500"></i>
          </div>
          <span className="text-white font-bold text-xl">CarRental</span>
        </div>

        {/* NAV LINKS - DESKTOP */}
        <nav className="hidden md:flex items-center gap-8 text-white font-medium">
          <a href="#" className="hover:text-yellow-300">Home</a>
          <a href="#about" className="hover:text-yellow-300">About</a>
          <a href="#cars" className="hover:text-yellow-300">Cars</a>
          <a href="#services" className="hover:text-yellow-300">Services</a>
          <a href="#contact" className="hover:text-yellow-300">Contact</a>
        </nav>

        {/* ICONS - DESKTOP */}
        <div className="hidden md:flex items-center gap-5 text-white text-xl">
          <i className="fa-solid fa-magnifying-glass hover:text-yellow-300 cursor-pointer"></i>
          <i className="fa-regular fa-heart hover:text-yellow-300 cursor-pointer"></i>
          <i className="fa-solid fa-user hover:text-yellow-300 cursor-pointer"></i>
        </div>

        {/* HAMBURGER BUTTON */}
        <button
          className="md:hidden text-2xl text-white"
          onClick={() => setOpen(!open)}
        >
          <i className={open ? "fa-solid fa-xmark" : "fa-solid fa-bars"}></i>
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden bg-gradient-to-r from-orange-500 to-red-500 px-6 py-4 space-y-4 animate-slideDown text-white">
          <a href="#" className="block hover:text-yellow-300 font-medium">Home</a>
          <a href="#about" className="block hover:text-yellow-300 font-medium">About</a>
          <a href="#cars" className="block hover:text-yellow-300 font-medium">Cars</a>
          <a href="#services" className="block hover:text-yellow-300 font-medium">Services</a>
          <a href="#contact" className="block hover:text-yellow-300 font-medium">Contact</a>

          <div className="flex items-center gap-5 text-xl pt-3 border-t border-white/20">
            <i className="fa-solid fa-magnifying-glass hover:text-yellow-300 cursor-pointer"></i>
            <i className="fa-regular fa-heart hover:text-yellow-300 cursor-pointer"></i>
            <i className="fa-solid fa-user hover:text-yellow-300 cursor-pointer"></i>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;

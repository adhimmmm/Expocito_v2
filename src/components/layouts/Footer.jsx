import React from "react";
import logo from "../../assets/react.svg";
import instagram from "../../assets/icon/instagram.png";

const Footer = () => {
  return (
    <footer className="bg-[#00205b] text-white py-20 px-6 md:px-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:text-center">
          <div className="col-span-1">
            <div className="flex items-center gap-4 mb-6">
              <img src={logo} alt="Logo" className="h-12 w-auto brightness-0 invert" />
              <h2 className="text-2xl font-black leading-tight uppercase tracking-tighter">Expocito</h2>
            </div>
            <p className="text-sm text-red-100 leading-relaxed opacity-90">We provide a holistic learning environment to foster growth and excellence. Our mission is to equip students with knowledge and values for a dynamic world.</p>
          </div>

          <div className="col-span-1">
            <h3 className="text-xl font-bold mb-8 border-b-2 border-white/20 pb-2 inline-block">About Us</h3>
            <ul className="space-y-4 text-sm font-medium">
              <li className="hover:underline cursor-pointer opacity-90 hover:opacity-100">Home</li>
              <li className="hover:underline cursor-pointer opacity-90 hover:opacity-100">Structure</li>
              <li className="hover:underline cursor-pointer opacity-90 hover:opacity-100">Gallery</li>
              <li className="hover:underline cursor-pointer opacity-90 hover:opacity-100">News & Events</li>
              <li className="hover:underline cursor-pointer opacity-90 hover:opacity-100">About Us</li>
            </ul>
          </div>

          <div className="col-span-1 md:text-center">
            <h3 className="text-xl font-bold mb-8 border-b-2 border-white/20 pb-2 inline-block">Social Media</h3>

            <div className="flex md:justify-center">
              <a
                href="#"
                className="
        w-12 h-12 
        flex items-center justify-center 
        rounded-full 
        bg-white/10 
        hover:bg-blue-500 
        transition-all duration-300
        hover:scale-110
      "
              >
                <img src={instagram} alt="Instagram" className="w-5 h-5 brightness-0 invert" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-20 pt-8 border-t border-white/10 text-center">
          <p className="text-[10px] md:text-xs text-red-100 opacity-60 tracking-widest font-bold">2026 EXPOCITO - ALL RIGHTS RESERVED</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

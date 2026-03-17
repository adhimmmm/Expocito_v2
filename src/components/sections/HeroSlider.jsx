import React, { useState } from "react";

const HeroSlider = () => {
  const [activeIndex, setActiveIndex] = useState(2);

  const slides = [
    { id: 1, title: "Computer Room", img: "https://i.pinimg.com/1200x/fd/89/cc/fd89cce0b421b6b4d37959ffc4422efc.jpg" },
    { id: 2, title: "Playground", img: "https://i.pinimg.com/1200x/fd/89/cc/fd89cce0b421b6b4d37959ffc4422efc.jpg" },
    { id: 3, title: "Campus", img: "https://i.pinimg.com/1200x/fd/89/cc/fd89cce0b421b6b4d37959ffc4422efc.jpg" },
    { id: 4, title: "Library", img: "https://i.pinimg.com/1200x/fd/89/cc/fd89cce0b421b6b4d37959ffc4422efc.jpg" },
    { id: 5, title: "Canteen", img: "https://i.pinimg.com/1200x/fd/89/cc/fd89cce0b421b6b4d37959ffc4422efc.jpg" },
  ];

  return (
    <section className="bg-gray-50 py-12 overflow-hidden flex flex-col justify-center">
      {/* Container Utama dengan Tinggi yang Lebih Kecil */}
      <div className="relative flex justify-center items-center h-75">
        {slides.map((slide, index) => {
          const offset = index - activeIndex;
          const isActive = index === activeIndex;
          const isVisible = Math.abs(offset) <= 2; 

          if (!isVisible) return null;

          return (
            <div
              key={slide.id}
              onClick={() => setActiveIndex(index)}
              className={`absolute transition-all duration-700 ease-in-out cursor-pointer rounded-3xl overflow-hidden shadow-lg
                ${isActive ? "z-30 w-70 md:w-95 h-65 opacity-100 scale-105" : "z-10 w-50 md:w-65 h-50 opacity-60 blur-[1px] grayscale-20"}
              `}
              style={{
                // Jarak tumpukan (offset) yang lebih rapat (75%)
                transform: `translateX(${offset * 75}%) ${!isActive ? "scale(0.85)" : ""}`,
                zIndex: 20 - Math.abs(offset),
              }}
            >
              <img src={slide.img} alt={slide.title} className="w-full h-full object-cover" />

              {/* Overlay Teks Lebih Ringkas */}
              <div className={`absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-5 text-white transition-opacity duration-500 ${isActive ? "opacity-100" : "opacity-0"}`}>
                <h3 className="text-xl font-bold">{slide.title}</h3>
                <p className="text-[10px] md:text-xs leading-snug text-gray-200 line-clamp-2 mt-1">Modern facilities for a vibrant learning environment.</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Indikator Kecil di Bawah */}
      <div className="flex justify-center gap-1.5 mt-8">
        {slides.map((_, i) => (
          <div key={i} className={`h-1 rounded-full transition-all duration-300 ${i === activeIndex ? "bg-blue-600 w-6" : "bg-gray-300 w-2"}`} />
        ))}
      </div>
    </section>
  );
};

export default HeroSlider;

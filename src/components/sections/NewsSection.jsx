import React from "react";
import Button from "../common/Button";
import NewsCard from "../common/NewsCard";

const NewsSection = () => {
  const newsData = [
    { id: 1, image: "https://i.pinimg.com/1200x/fd/89/cc/fd89cce0b421b6b4d37959ffc4422efc.jpg", title: "Achievement Award" },
    { id: 2, image: "https://i.pinimg.com/1200x/fd/89/cc/fd89cce0b421b6b4d37959ffc4422efc.jpg", title: "Badminton 2024" },
    { id: 3, image: "https://i.pinimg.com/1200x/fd/89/cc/fd89cce0b421b6b4d37959ffc4422efc.jpg", title: "Science Fair" },
    { id: 4, image: "https://i.pinimg.com/1200x/fd/89/cc/fd89cce0b421b6b4d37959ffc4422efc.jpg", title: "Library Wing" },
  ];

  return (
    <section className="relative py-24 px-6 bg-gray-50 overflow-hidden">
      {/* --- FLOATING ICONS SPREAD --- */}
      {/* Kiri Atas & Sekitarnya */}
      <div className="absolute top-10 left-[5%] text-green-400 animate-bounce text-2xl">🌀</div>
      <div className="absolute top-32 left-[12%] text-blue-300 opacity-60 text-xl rotate-12">⭐</div>
      <div className="absolute top-[20%] left-[2%] text-pink-300 opacity-40 text-4xl">●</div>

      {/* Kanan Atas & Sekitarnya */}
      <div className="absolute top-20 right-[8%] text-pink-400 animate-pulse text-2xl">🔺</div>
      <div className="absolute top-10 right-[15%] text-yellow-400 opacity-70 text-3xl animate-spin-slow" style={{ animationDuration: "8s" }}>
        ✨
      </div>
      <div className="absolute top-[35%] right-[2%] text-indigo-300 opacity-50 text-2xl">✦</div>

      {/* Tengah Kiri & Kanan */}
      <div className="absolute top-1/2 left-[4%] text-orange-400 transform -translate-y-1/2 rotate-45 text-2xl">⚡</div>
      <div className="absolute top-[60%] right-[5%] text-green-300 opacity-60 text-3xl">■</div>
      <div className="absolute top-[45%] right-[10%] text-purple-400 opacity-40 text-xl">💠</div>

      {/* Kiri Bawah & Sekitarnya */}
      <div className="absolute bottom-20 left-[8%] text-orange-400 transform rotate-45 text-3xl">⚡</div>
      <div className="absolute bottom-10 left-[15%] text-blue-300 opacity-50 text-2xl animate-bounce">◈</div>
      <div className="absolute bottom-32 left-[2%] text-red-300 opacity-40 text-xl">✖</div>

      {/* Kanan Bawah & Sekitarnya */}
      <div className="absolute bottom-10 right-20 text-blue-400 font-bold text-3xl animate-pulse">＋</div>
      <div className="absolute bottom-32 right-[5%] text-green-400 opacity-50 text-2xl -rotate-12">🍃</div>
      <div className="absolute bottom-12 right-[12%] text-pink-200 text-4xl opacity-40">✸</div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
            Latest News & <span className="text-[#00205b]">Events</span>
          </h2>
          <div className="h-1.5 w-24 bg-[#00205b] mt-5 rounded-full shadow-sm" />
        </div>

        {/* Grid Card */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {newsData.slice(0, 4).map((news) => (
            <NewsCard key={news.id} {...news} />
          ))}
        </div>

        {/* Button View More */}
        <div className="flex justify-center mt-16">
          <Button click={() => alert("aman news")} style="bg-blue-900 hover:bg-blue-800 text-white font-bold py-4 px-12 rounded-2xl shadow-lg transition-all transform hover:scale-105 active:scale-95 text-xl">
            View More
          </Button>
        </div>

        {/* Dekorasi Tambahan Bawah */}
        <div className="flex justify-center gap-8 mt-16 opacity-30 text-2xl tracking-[0.5em]">
          <span>△</span> <span>⬡</span> <span>□</span> <span>◯</span> <span>✧</span>
        </div>
      </div>
    </section>
  );
};

export default NewsSection;

import React from "react";
import Button from "../common/Button";

const WelcomeSection = () => {
  return (
    <section className="relative py-20 px-6 text-center max-w-5xl mx-auto overflow-hidden">
      <div className="absolute top-10 left-10 text-green-400 animate-bounce">🌀</div>
      <div className="absolute bottom-20 left-20 text-orange-400 transform rotate-45">⚡</div>
      <div className="absolute top-20 right-10 text-pink-400">🔺</div>
      <div className="absolute bottom-10 right-20 text-blue-400 font-bold">＋</div>

      <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
        Welcome to <span className="text-[#00205b]">Expocito</span>
      </h1>

      <p className="text-gray-600 text-lg leading-relaxed mb-10 max-w-4xl mx-auto">
        Sebuah arsip digital untuk semua kenangan yang pernah kita buat. Dirancang sebagai pengingat akan setiap tawa, perjuangan, dan kebersamaan yang membentuk kita hari ini. Karena meski kelas mungkin berakhir, cerita kita di Expocito
        akan selalu punya tempat untuk pulang.
      </p>

      <Button click={() => alert("aman")} style="bg-blue-900 hover:bg-blue-800 hover:cursor-pointer text-white font-bold py-4 px-10 rounded-2xl shadow-lg transition-all transform hover:scale-105 active:scale-95 text-xl">
        About Us
      </Button>

      <div className="flex justify-center gap-12 mt-12 opacity-30 text-2xl">
        <span>△</span> <span>⬡</span> <span>□</span>
      </div>
    </section>
  );
};

export default WelcomeSection;

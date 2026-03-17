import graduationLogo from "../../assets/icon/graduation.png"

const StatisticsSection = () => {
  const stats = [
    {
      id: 2,
      icon: "👥",
      value: "250+",
      label: "Faculty & Staff",
    },
    {
      id: 4,
      icon: "🎓",
      value: "99.7%",
      label: "Average Passing Score",
    },
    {
      id: 3,
      icon: "👨‍👩‍👧‍👦",
      value: "5000+",
      label: "Current Students",
    },
  ];

  return (
    <section className="relative bg-[#00205b] py-16 px-6 overflow-hidden text-white">
      {/* Dekorasi Ikon Melayang (Floating Icons) */}
      <div className="absolute top-10 left-10 opacity-20 text-2xl">@</div>
      <div className="absolute top-20 right-20 opacity-20 text-2xl">+</div>
      <div className="absolute bottom-10 left-1/4 opacity-20 text-xl">~</div>
      <div className="absolute top-1/2 right-10 opacity-20 text-xl">x</div>

      <div className="max-w-6xl mx-auto text-center relative z-10">
        {/* Header Bagian */}
        <div className="mb-12 flex flex-col items-center">
          <div className="">
            <img src={graduationLogo} alt="graduation-cap" />
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-2">Class Statistics at a Glance!</h2>
          <p className="text-red-100 font-medium">Top Ranked Private School in Bangladesh</p>
        </div>

        {/* Baris Statistik */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {stats.map((item) => (
            <div key={item.id} className="flex flex-col items-center transition-transform hover:scale-105">
              <div className="text-5xl mb-4 opacity-90">{item.icon}</div>
              <h3 className="text-4xl font-black mb-1">{item.value}</h3>
              <p className="text-sm font-medium text-red-100 uppercase tracking-wider text-center">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatisticsSection;

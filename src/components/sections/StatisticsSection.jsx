import graduationLogo from "../../assets/icon/graduation.png"

const StatisticsSection = () => {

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
          {/* {stats.map((item) => (
           
          ))} */}
          <div className="flex flex-col items-center transition-transform hover:scale-105">
            <img src="/img/women.png" className="text-5xl mb-4 opacity-90"></img>
            <h3 className="text-4xl font-black mb-1">20</h3>
            <p className="text-sm font-medium text-red-100 uppercase tracking-wider text-center">Women</p>
          </div>

          <div className="flex flex-col items-center transition-transform hover:scale-105">
            <img src="/img/women.png" className="text-5xl mb-4 opacity-90"></img>
            <h3 className="text-4xl font-black mb-1">20</h3>
            <p className="text-sm font-medium text-red-100 uppercase tracking-wider text-center">Women</p>
          </div>

          <div className="flex flex-col items-center transition-transform hover:scale-105">
            <img src="/img/men.png" className="text-5xl mb-4 opacity-90"></img>
            <h3 className="text-4xl font-black mb-1">30</h3>
            <p className="text-sm font-medium text-red-100 uppercase tracking-wider text-center">Men</p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default StatisticsSection;

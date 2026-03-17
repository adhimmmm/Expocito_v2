import bgDefault from "../../assets/img/download.jpg"

const PageHero = (props) => {
    const {title, subtitle, bgImage = bgDefault} = props;
    return (
      <section
        className="relative h-80 flex items-center justify-center rounded-b-xl max-w-7xl mx-auto"
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay
        <div className="absolute inset-0 bg-[#00205b]/80"></div> */}

        {/* Content */}
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">{title}</h1>
          <p className="text-sm md:text-base text-white/80">{subtitle}</p>
        </div>
      </section>
    );
}

export default PageHero;
import Footer from "../components/layouts/Footer";
import Navbar from "../components/layouts/Navbar";
import GallerySection from "../components/sections/GallerySection";
import HeroSlider from "../components/sections/HeroSlider";
import NewsSection from "../components/sections/NewsSection";
import StatisticsSection from "../components/sections/StatisticsSection";
import WelcomeSection from "../components/sections/WelcomeSection";

const HomePage = () => {
    return (
      <>
        <Navbar />
        <HeroSlider />
        <WelcomeSection />
        <StatisticsSection />
        <GallerySection />
        <NewsSection />
        <Footer />
      </>
    );
}

export default HomePage;
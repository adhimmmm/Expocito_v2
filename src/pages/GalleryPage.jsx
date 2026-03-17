import Footer from "../components/layouts/Footer";
import Navbar from "../components/layouts/Navbar";
import GallerySection from "../components/sections/GallerySection";
import PageHero from "../components/sections/PageHero";

import bgImage from "../assets/img/download.jpg";

const GalleryPage = () => {
  return (
    <>
      <Navbar />

      <PageHero bgImage={bgImage} title="Gallery Class" subtitle="Explore our moments, events, and activities" />

      <GallerySection />

      <Footer />
    </>
  );
};

export default GalleryPage;

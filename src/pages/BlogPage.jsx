import Footer from "../components/layouts/Footer"
import Navbar from "../components/layouts/Navbar"
import PageHero from "../components/sections/PageHero";

const BlogPage = () => {
    return (
      <>
        <Navbar />
        <PageHero 
        title="Blog"
        subtitle="halaman Blog"
        />
        <Footer />
      </>
    );
}

export default BlogPage;
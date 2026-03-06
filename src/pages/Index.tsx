import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import PopularDishes from "@/components/PopularDishes";
import KoreanExperience from "@/components/KoreanExperience";
import PhotoGallery from "@/components/PhotoGallery";
import LocationSection from "@/components/LocationSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <PopularDishes />
      <KoreanExperience />
      <PhotoGallery />
      <LocationSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Index;

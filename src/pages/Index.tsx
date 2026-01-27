import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import FeaturedSection from "@/components/FeaturedSection";
import CouponSection from "@/components/CouponSection";
import Footer from "@/components/Footer";
import MouseGlow from "@/components/MouseGlow";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-hero">
      <MouseGlow />
      <Header />
      <main>
        <HeroSection />
        <FeaturedSection />
        <CouponSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
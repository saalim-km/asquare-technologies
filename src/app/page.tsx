import FeaturedCourses from "@/components/FeaturedCourses";
import Footer from "@/components/Footer";
import GoogleReviews from "@/components/GoogleReviews";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import Placements from "@/components/Placements";
import Testimonials from "@/components/Testimonials";
import WhyASquare from "@/components/WhyASquare";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header/>
      <HeroSection />
      <FeaturedCourses />
      <WhyASquare />
      <Testimonials />
      <GoogleReviews />
      <Placements />
      <Footer />
    </div>
  );
}

import Navbar from "../components/layout/Navbar";
import HeroV2 from "../components/landing/HeroV2";
import TrustStrip from "../components/landing/TrustStrip";
import StorySection from "../components/landing/StorySection";
import RoutineSection from "../components/landing/RoutineSection";
import ProductShowcase from "../components/landing/ProductShowcase";
import WhySartex from "../components/landing/WhySartex";
import LaunchClub from "../components/landing/LaunchClub";
import Footer from "../components/layout/Footer";

export default function HomeV2() {
  return (
    <>
      <Navbar />
      <HeroV2 />
      <TrustStrip />
      <StorySection />
      <RoutineSection />
      <ProductShowcase />
      <WhySartex />
      <LaunchClub />
      <Footer />
    </>
  );
}
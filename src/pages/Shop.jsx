import Navbar from "../components/layout/Navbar";
import ShopHero from "../components/shop/ShopHero";
import FilterBar from "../components/shop/FilterBar";
import ProductGrid from "../components/shop/ProductGrid";
import Footer from "../components/layout/Footer";

export default function Shop() {
  return (
    <>
      <Navbar />
      <ShopHero />
      <FilterBar />
      <ProductGrid />
      <Footer />
    </>
  );
}
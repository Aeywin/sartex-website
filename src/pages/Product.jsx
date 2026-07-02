import { useParams } from "react-router-dom";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import ProductGallery from "../components/product/ProductGallery";
import ProductInfo from "../components/product/ProductInfo";

import { getProduct } from "../utils/getProduct";

export default function Product() {

  const { slug } = useParams();

  const product = getProduct(slug);

  if (!product) {
    return (
      <h1 className="text-center text-5xl mt-40">
        Product Not Found
      </h1>
    );
  }

  return (
    <>
      <Navbar />

      <section className="bg-[#FAFAF7] py-28">

        <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-20">

          <ProductGallery product={product} />

          <ProductInfo product={product} />

        </div>

      </section>

      <Footer />
    </>
  );
}
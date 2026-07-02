import products from "../data/products";
import ProductCard from "./ProductCard";

export default function ProductsSection() {
  return (
    <section className="bg-[#FAFAF8] py-24 px-8">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">

          <p className="uppercase tracking-[6px] text-gray-500 text-sm mb-3">
            FIRST COLLECTION
          </p>

          <h2 className="text-6xl font-bold">
            Our Products
          </h2>

          <p className="text-gray-500 mt-5 text-lg">
            Premium Korean-inspired skincare for Indian men.
          </p>

        </div>

        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">

          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        </div>

      </div>
    </section>
  );
}

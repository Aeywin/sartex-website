import { useCart } from "../../context/CartContext";

export default function ProductInfo({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="flex flex-col justify-center">

      <p className="uppercase tracking-[5px] text-gray-500">
        {product.category}
      </p>

      <h1 className="text-6xl font-black mt-4 leading-tight">
        {product.name}
      </h1>

      <p className="text-gray-600 text-xl mt-8 leading-9">
        {product.description}
      </p>

      <div className="flex items-center gap-6 mt-10">

        <h2 className="text-5xl font-black">
          ₹{product.price}
        </h2>

        <span className="text-xl text-gray-500">
          {product.size}
        </span>

      </div>

      <div className="flex gap-5 mt-12">

        <button
          onClick={() => addToCart(product)}
          className="bg-black text-white px-10 py-5 rounded-full hover:scale-105 transition"
        >
          Add To Cart
        </button>

        <button className="border border-black px-10 py-5 rounded-full hover:bg-black hover:text-white transition">
          Buy Now
        </button>

      </div>

    </div>
  );
}
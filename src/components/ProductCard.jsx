import { motion } from "framer-motion";

export default function ProductCard({ product }) {
  return (
    <motion.div
      whileHover={{ y: -10, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className="group bg-white rounded-[30px] overflow-hidden shadow-sm border border-gray-200 hover:shadow-2xl transition-all"
    >
      <div className="relative h-[380px] bg-[#f8f8f8] flex items-center justify-center overflow-hidden">

        <img
          src={product.image}
          alt={product.name}
          className="w-56 object-contain blur-md group-hover:blur-sm transition-all duration-700"
        />

        <div className="absolute inset-0 flex items-center justify-center">

          <div className="w-24 h-24 rounded-full bg-white/80 backdrop-blur-xl flex items-center justify-center text-5xl font-bold shadow-xl group-hover:scale-110 transition">
            ?
          </div>

        </div>

        <div className="absolute top-5 left-5 bg-black text-white text-xs tracking-[4px] px-4 py-2 rounded-full">
          {product.badge}
        </div>

      </div>

      <div className="p-8">

        <p className="uppercase tracking-[4px] text-gray-400 text-xs">
          {product.subtitle}
        </p>

        <h3 className="text-3xl font-semibold mt-3">
          {product.name}
        </h3>

        <p className="text-gray-500 mt-3 leading-7">
          {product.description}
        </p>

        <div className="flex justify-between items-center mt-8">

          <div>
            <h2 className="text-4xl font-bold">
              ₹{product.price}
            </h2>

            <p className="text-gray-400">
              {product.size}
            </p>
          </div>

          <button className="bg-black text-white px-7 py-3 rounded-full hover:bg-neutral-800 transition">
            Coming Soon
          </button>

        </div>

      </div>
    </motion.div>
  );
}

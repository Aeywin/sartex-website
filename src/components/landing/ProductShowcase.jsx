const products = [
  {
    title: "Daily Shield Sunscreen",
    subtitle: "Protect",
    image: "/products/sunscreen.png",
    desc: "Lightweight daily SPF with a comfortable finish designed for everyday wear.",
  },
  {
    title: "Barrier Repair Moisturizer",
    subtitle: "Hydrate",
    image: "/products/moisturizer.png",
    desc: "Long-lasting hydration with a lightweight texture that fits into any routine.",
  },
  {
    title: "Deep Clean Face Wash",
    subtitle: "Cleanse",
    image: "/products/facewash.png",
    desc: "Removes excess oil, dirt and impurities while leaving skin feeling fresh.",
  },
];

export default function ProductShowcase() {
  return (
    <section className="bg-white">

      {products.map((product, index) => (

        <div
          key={product.title}
          className="max-w-7xl mx-auto px-8 py-36 grid lg:grid-cols-2 gap-20 items-center"
        >

          <div className={index % 2 ? "lg:order-2" : ""}>

            <p className="uppercase tracking-[6px] text-gray-500 mb-5">
              {product.subtitle}
            </p>

            <h2 className="text-6xl font-black leading-tight">
              {product.title}
            </h2>

            <p className="mt-8 text-xl leading-9 text-gray-600 max-w-lg">
              {product.desc}
            </p>

            <button className="mt-10 bg-black text-white px-8 py-4 rounded-full hover:scale-105 transition">
              Learn More
            </button>

          </div>

          <div
            className={`flex justify-center ${
              index % 2 ? "lg:order-1" : ""
            }`}
          >

            <img
              src={product.image}
              alt={product.title}
              className="w-[380px] hover:scale-105 transition duration-500"
            />

          </div>

        </div>

      ))}

    </section>
  );
}

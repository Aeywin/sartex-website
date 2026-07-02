export default function Hero() {
  return (
    <section className="bg-[#FAFAF8] overflow-hidden">

      <div className="max-w-7xl mx-auto min-h-[90vh] grid lg:grid-cols-2 items-center px-8">

        {/* LEFT */}

        <div>

          <span className="uppercase tracking-[6px] text-gray-500">
            Launching Soon
          </span>

          <h1 className="text-[82px] leading-[88px] font-black mt-6">
            Better Skin.
            <br />
            Better You.
          </h1>

          <p className="text-gray-500 text-xl leading-9 mt-8 max-w-xl">
            Korean-inspired skincare engineered for Indian men.
            Premium ingredients. Clean formulations.
            Designed for everyday confidence.
          </p>

          <div className="flex gap-5 mt-12">

            <button className="bg-black text-white px-9 py-4 rounded-full hover:scale-105 transition">
              Explore Collection
            </button>

            <button className="border border-black px-9 py-4 rounded-full hover:bg-black hover:text-white transition">
              Learn More
            </button>

          </div>

          <div className="flex gap-16 mt-16">

            <div>
              <h2 className="text-4xl font-bold">SPF50+</h2>
              <p className="text-gray-500 mt-2">Maximum Protection</p>
            </div>

            <div>
              <h2 className="text-4xl font-bold">0%</h2>
              <p className="text-gray-500 mt-2">Parabens</p>
            </div>

            <div>
              <h2 className="text-4xl font-bold">100%</h2>
              <p className="text-gray-500 mt-2">Cruelty Free</p>
            </div>

          </div>

        </div>

        {/* RIGHT */}

        <div className="relative flex justify-center">

          <div className="absolute w-[650px] h-[650px] bg-yellow-100 rounded-full blur-[140px] opacity-60" />

          {/* Sunscreen */}

          <div className="absolute left-8 top-28 bg-white rounded-[35px] shadow-2xl p-6 rotate-[-12deg]">

            <img
              src="/products/sunscreen.png"
              className="w-44 blur-sm"
            />

          </div>

          {/* Moisturizer */}

          <div className="relative z-10 bg-white rounded-[40px] shadow-2xl p-8">

            <img
              src="/products/moisturizer.png"
              className="w-60 blur-sm"
            />

          </div>

          {/* Face Wash */}

          <div className="absolute right-8 bottom-24 bg-white rounded-[35px] shadow-2xl p-6 rotate-[12deg]">

            <img
              src="/products/facewash.png"
              className="w-44 blur-sm"
            />

          </div>

          {/* Unrevealed Badge */}

          <div className="absolute top-0 right-0 bg-black text-white px-6 py-3 rounded-full tracking-[4px] text-xs">
            UNREVEALED
          </div>

        </div>

      </div>

    </section>
  );
}
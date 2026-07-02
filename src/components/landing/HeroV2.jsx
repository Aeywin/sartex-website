export default function HeroV2() {
  return (
    <section className="min-h-screen bg-[#FAFAF7] overflow-hidden">

      <div className="max-w-7xl mx-auto min-h-screen grid lg:grid-cols-2 items-center px-8">

        {/* LEFT */}

        <div>

          <p className="uppercase tracking-[6px] text-gray-500 mb-6">
            Launching Soon
          </p>

          <h1 className="text-[90px] leading-[88px] font-black text-[#111111]">
            Healthy
            <br />
            Skin.
            <br />
            Every
            <br />
            Day.
          </h1>

          <p className="mt-10 text-gray-600 text-xl leading-9 max-w-xl">
            Thoughtfully formulated with high-performance ingredients inspired by
            Korean skincare innovation for everyday skincare.
          </p>

          <div className="flex gap-5 mt-12">

            <button className="bg-black text-white px-9 py-4 rounded-full hover:scale-105 transition">
              Shop Collection
            </button>

            <button className="border border-black px-9 py-4 rounded-full hover:bg-black hover:text-white transition">
              Learn More
            </button>

          </div>

        </div>

        {/* RIGHT */}

        <div className="relative h-[700px] flex items-center justify-center">

          {/* Glow */}

          <div className="absolute w-[550px] h-[550px] bg-yellow-100 rounded-full blur-[130px] opacity-40"></div>

          {/* Moisturizer */}

          <img
            src="/products/moisturizer.png"
            alt="Moisturizer"
            className="absolute w-[320px] z-20"
          />

          {/* Sunscreen */}

          <img
            src="/products/sunscreen.png"
            alt="Sunscreen"
            className="absolute w-[190px] left-0 bottom-24 rotate-[-8deg]"
          />

          {/* Face Wash */}

          <img
            src="/products/facewash.png"
            alt="Face Wash"
            className="absolute w-[190px] right-0 bottom-24 rotate-[8deg]"
          />

        </div>

      </div>

    </section>
  );
}
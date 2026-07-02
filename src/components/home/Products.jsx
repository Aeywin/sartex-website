export default function Products() {
  return (
    <section className="bg-white py-32">

      <div className="max-w-7xl mx-auto px-8">

        <div className="text-center">

          <p className="uppercase tracking-[6px] text-gray-500">
            First Collection
          </p>

          <h2 className="text-7xl font-black mt-5">
            Designed For
            <br />
            Everyday Skin.
          </h2>

          <p className="text-xl text-gray-500 mt-8 max-w-2xl mx-auto leading-9">
            A simple routine with three essentials.
            Cleanse. Hydrate. Protect.
          </p>

        </div>

        <div className="grid lg:grid-cols-3 gap-10 mt-24">

          {/* Face Wash */}

          <div className="group rounded-[40px] bg-[#FAFAF8] overflow-hidden hover:shadow-2xl transition-all duration-500">

            <div className="h-[420px] flex items-center justify-center relative">

              <img
                src="/products/facewash.png"
                className="w-56 blur-sm group-hover:blur-0 transition duration-700 group-hover:scale-110"
                alt="Face Wash"
              />

              <span className="absolute top-8 left-8 bg-black text-white text-xs px-5 py-2 rounded-full tracking-[3px]">
                UNREVEALED
              </span>

            </div>

            <div className="p-10">

              <h3 className="text-3xl font-bold">
                Deep Clean Face Wash
              </h3>

              <p className="text-gray-500 mt-3">
                100ml • Gentle Low pH Formula
              </p>

              <div className="flex justify-between items-center mt-10">

                <h2 className="text-4xl font-bold">
                  ₹349
                </h2>

                <button className="bg-black text-white px-7 py-3 rounded-full hover:bg-neutral-800 transition">
                  Coming Soon
                </button>

              </div>

            </div>

          </div>

          {/* Moisturizer */}

          <div className="group rounded-[40px] bg-black text-white overflow-hidden hover:shadow-2xl transition-all duration-500 scale-105">

            <div className="h-[420px] flex items-center justify-center relative">

              <img
                src="/products/moisturizer.png"
                className="w-60 blur-sm group-hover:blur-0 transition duration-700 group-hover:scale-110"
                alt="Moisturizer"
              />

              <span className="absolute top-8 left-8 bg-white text-black text-xs px-5 py-2 rounded-full tracking-[3px]">
                BESTSELLER
              </span>

            </div>

            <div className="p-10">

              <h3 className="text-3xl font-bold">
                Barrier Repair Moisturizer
              </h3>

              <p className="text-gray-400 mt-3">
                75ml • Lightweight Gel Cream
              </p>

              <div className="flex justify-between items-center mt-10">

                <h2 className="text-4xl font-bold">
                  ₹549
                </h2>

                <button className="bg-white text-black px-7 py-3 rounded-full hover:bg-gray-200 transition">
                  Coming Soon
                </button>

              </div>

            </div>

          </div>

          {/* Sunscreen */}

          <div className="group rounded-[40px] bg-[#FAFAF8] overflow-hidden hover:shadow-2xl transition-all duration-500">

            <div className="h-[420px] flex items-center justify-center relative">

              <img
                src="/products/sunscreen.png"
                className="w-56 blur-sm group-hover:blur-0 transition duration-700 group-hover:scale-110"
                alt="Sunscreen"
              />

              <span className="absolute top-8 left-8 bg-black text-white text-xs px-5 py-2 rounded-full tracking-[3px]">
                SPF 50+
              </span>

            </div>

            <div className="p-10">

              <h3 className="text-3xl font-bold">
                Daily Shield Sunscreen
              </h3>

              <p className="text-gray-500 mt-3">
                60ml • SPF50 PA++++
              </p>

              <div className="flex justify-between items-center mt-10">

                <h2 className="text-4xl font-bold">
                  ₹599
                </h2>

                <button className="bg-black text-white px-7 py-3 rounded-full hover:bg-neutral-800 transition">
                  Coming Soon
                </button>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

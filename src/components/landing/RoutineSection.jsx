export default function RoutineSection() {
  return (
    <section className="bg-[#111111] text-white py-36 overflow-hidden">

      <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-20 items-center">

        {/* LEFT */}

        <div>

          <p className="uppercase tracking-[6px] text-gray-400 mb-6">
            COMPLETE ROUTINE
          </p>

          <h2 className="text-7xl font-black leading-tight">

            Cleanse.
            <br />

            Hydrate.
            <br />

            Protect.

          </h2>

          <p className="text-gray-300 text-xl mt-10 leading-9 max-w-xl">

            Three essential steps designed to work together.
            A simple daily routine for healthier-looking skin.

          </p>

          <div className="flex items-center gap-6 mt-12">

            <div>

              <p className="text-gray-500 line-through text-2xl">

                ₹1497

              </p>

              <h3 className="text-6xl font-black">

                ₹1299

              </h3>

            </div>

            <button className="bg-white text-black px-8 py-4 rounded-full font-semibold hover:scale-105 transition">

              Shop Routine

            </button>

          </div>

        </div>

        {/* RIGHT */}

        <div className="relative flex justify-center items-center h-[650px]">

          <img
            src="/products/moisturizer.png"
            className="absolute w-[330px] z-20"
            alt=""
          />

          <img
            src="/products/sunscreen.png"
            className="absolute w-[180px] left-0 bottom-16 rotate-[-10deg]"
            alt=""
          />

          <img
            src="/products/facewash.png"
            className="absolute w-[180px] right-0 bottom-16 rotate-[10deg]"
            alt=""
          />

        </div>

      </div>

    </section>
  );
}

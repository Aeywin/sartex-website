import { motion } from "framer-motion";

export default function ComboSection() {
  return (
    <section className="bg-[#FAFAF8] py-28">
      <div className="max-w-7xl mx-auto px-8">

        <motion.div
          whileHover={{ scale: 1.01 }}
          className="rounded-[40px] overflow-hidden bg-[#111] text-white grid lg:grid-cols-2 items-center"
        >

          {/* LEFT */}

          <div className="p-16">

            <p className="tracking-[4px] uppercase text-yellow-400 text-sm mb-6">
              Complete Routine
            </p>

            <h2 className="text-6xl font-bold leading-tight">
              Everything
              <br />
              Your Skin
              <br />
              Needs.
            </h2>

            <p className="text-neutral-400 mt-8 leading-8 max-w-md">
              Cleanse. Hydrate. Protect.
              <br />
              The complete Sartex routine made for Indian men.
            </p>

            <div className="flex items-center gap-5 mt-12">

              <h3 className="text-5xl font-bold">
                ₹1299
              </h3>

              <div>

                <p className="line-through text-neutral-500">
                  ₹1497
                </p>

                <span className="text-green-400">
                  Save ₹198
                </span>

              </div>

            </div>

            <button className="mt-12 bg-white text-black px-10 py-4 rounded-full font-semibold hover:bg-neutral-200 transition">
              BUY COMBO
            </button>

          </div>

          {/* RIGHT */}

          <div className="relative flex justify-center items-center h-[650px]">

            <div className="absolute w-[480px] h-[480px] rounded-full bg-yellow-500/10 blur-[120px]" />

            <div className="flex gap-8">

              <div className="w-40 h-80 bg-white/10 rounded-3xl backdrop-blur-xl flex items-center justify-center text-7xl blur-sm">
                ?
              </div>

              <div className="w-40 h-96 bg-white/10 rounded-3xl backdrop-blur-xl flex items-center justify-center text-7xl blur-sm">
                ?
              </div>

              <div className="w-40 h-80 bg-white/10 rounded-3xl backdrop-blur-xl flex items-center justify-center text-7xl blur-sm">
                ?
              </div>

            </div>

            <div className="absolute top-10 right-10 bg-yellow-400 text-black px-5 py-2 rounded-full font-semibold">
              BEST VALUE
            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}

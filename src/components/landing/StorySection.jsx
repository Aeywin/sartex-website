export default function StorySection() {
  return (
    <section className="bg-[#FAFAF7] py-36">

      <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-20 items-center">

        {/* LEFT */}

        <div>

          <p className="uppercase tracking-[6px] text-gray-500 mb-8">
            OUR PHILOSOPHY
          </p>

          <h2 className="text-7xl font-black leading-tight text-[#111111]">

            Healthy skin
            <br />
            doesn't begin
            <br />
            with complicated
            <br />
            routines.

          </h2>

          <p className="mt-10 text-xl leading-9 text-gray-600 max-w-xl">

            It begins with consistency.

            <br /><br />

            Thoughtfully formulated products.
            Simple daily habits.
            Better skin over time.

          </p>

        </div>

        {/* RIGHT */}

        <div className="flex justify-center">

          <img
            src="/products/moisturizer.png"
            alt="Moisturizer"
            className="w-[380px] hover:scale-105 transition duration-500"
          />

        </div>

      </div>

    </section>
  );
}
export default function Newsletter() {
  return (
    <section className="bg-black text-white py-28">

      <div className="max-w-5xl mx-auto text-center px-8">

        <p className="uppercase tracking-[6px] text-gray-400">
          Stay Updated
        </p>

        <h2 className="text-6xl font-bold mt-6">
          Be The First To
          <br />
          Experience Sartex.
        </h2>

        <p className="text-gray-400 mt-8 text-lg leading-8 max-w-2xl mx-auto">
          Join our mailing list and get notified before launch,
          exclusive discounts, early access and skincare tips.
        </p>

        <div className="flex justify-center mt-12">

          <div className="flex bg-white rounded-full overflow-hidden w-[700px]">

            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-8 py-5 text-black outline-none text-lg"
            />

            <button className="bg-black text-white px-10 border-l border-neutral-700 hover:bg-neutral-900 transition">
              Join Waitlist
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}

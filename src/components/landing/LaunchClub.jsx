export default function LaunchClub() {
  return (
    <section className="bg-[#111111] text-white py-36">

      <div className="max-w-4xl mx-auto px-8 text-center">

        <p className="uppercase tracking-[6px] text-gray-400 mb-6">
          Launch Club
        </p>

        <h2 className="text-7xl font-black leading-tight">

          Be Among
          <br />
          The First.

        </h2>

        <p className="mt-10 text-xl leading-9 text-gray-300 max-w-2xl mx-auto">

          Join the Sartex Launch Club to receive
          early access, launch-day offers,
          exclusive product updates and skincare insights.

        </p>

        <div className="mt-14 flex flex-col lg:flex-row gap-4 justify-center">

          <input
            type="email"
            placeholder="Enter your email"
            className="bg-white text-black rounded-full px-8 py-5 w-full lg:w-[420px] outline-none text-lg"
          />

          <button
            className="bg-[#D8A84B] hover:bg-[#c89a41] text-black font-semibold rounded-full px-10 py-5 transition"
          >
            Join Launch Club
          </button>

        </div>

        <p className="mt-8 text-sm text-gray-500">
          No spam. Just product launches, skincare education and exclusive updates.
        </p>

      </div>

    </section>
  );
}

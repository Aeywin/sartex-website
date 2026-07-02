export default function Features() {
  const features = [
    {
      icon: "✨",
      title: "Korean Formula",
      desc: "Inspired by advanced Korean skincare technology.",
    },
    {
      icon: "🛡️",
      title: "Dermatologically Tested",
      desc: "Designed to be gentle for everyday use.",
    },
    {
      icon: "💧",
      title: "Made For Indian Climate",
      desc: "Built for heat, humidity and daily pollution.",
    },
    {
      icon: "🌿",
      title: "Cruelty Free",
      desc: "No animal testing. Clean and responsible.",
    },
  ];

  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-8">

        <div className="text-center mb-16">

          <p className="uppercase tracking-[6px] text-gray-500 text-sm">
            WHY SARTEX
          </p>

          <h2 className="text-6xl font-bold mt-4">
            Built For Modern Men
          </h2>

          <p className="text-gray-500 mt-6 text-lg">
            Premium skincare engineered for everyday performance.
          </p>

        </div>

        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">

          {features.map((feature) => (

            <div
              key={feature.title}
              className="rounded-[30px] border border-gray-200 p-10 text-center hover:shadow-xl transition"
            >

              <div className="text-5xl mb-6">
                {feature.icon}
              </div>

              <h3 className="text-2xl font-bold mb-4">
                {feature.title}
              </h3>

              <p className="text-gray-500 leading-8">
                {feature.desc}
              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}
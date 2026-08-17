export default function Features() {
  const features = [
    {
      number: "01",
      title: "Share everything",
      text: "Bring all your important links, social profiles, content and websites together in one place.",
      icon: "↗",
      bg: "bg-[#E9FF66]",
    },
    {
      number: "02",
      title: "Grow your audience",
      text: "Give your audience one simple destination to discover everything you create and share.",
      icon: "♡",
      bg: "bg-[#FFB7D5]",
    },
    {
      number: "03",
      title: "Understand your audience",
      text: "See what your visitors are clicking and learn which content gets the most attention.",
      icon: "◉",
      bg: "bg-[#E8D5FF]",
    },
    {
      number: "04",
      title: "Make it yours",
      text: "Create a profile that matches your personality, personal brand or business.",
      icon: "✦",
      bg: "bg-[#B7E4FF]",
    },
  ];

  return (
    <section
      id="features"
      className="bg-[#F5F5F3] py-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Heading */}
        <div className="max-w-3xl">

          <p className="text-green-700 font-bold uppercase tracking-wider">
            Features
          </p>

          <h2 className="text-5xl lg:text-7xl font-extrabold text-black mt-4 leading-[0.95]">
            Everything you need.
            <br />
            All in one place.
          </h2>

          <p className="text-gray-600 text-lg lg:text-xl mt-7 max-w-2xl">
            Create a powerful online presence with simple tools designed to
            help you share, connect and grow.
          </p>

        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 gap-6 mt-16">

          {features.map((feature) => (
            <div
              key={feature.number}
              className={`${feature.bg} rounded-[2rem] p-8 lg:p-10 min-h-[360px] flex flex-col justify-between border-2 border-black/10 hover:-translate-y-2 transition duration-300`}
            >

              {/* Top */}
              <div className="flex justify-between items-start">

                <span className="text-sm font-bold">
                  {feature.number}
                </span>

                <div className="w-14 h-14 bg-black text-white rounded-full flex items-center justify-center text-2xl">
                  {feature.icon}
                </div>

              </div>

              {/* Bottom */}
              <div>

                <h3 className="text-3xl lg:text-4xl font-extrabold text-black">
                  {feature.title}
                </h3>

                <p className="text-gray-800 text-lg mt-4 max-w-lg leading-relaxed">
                  {feature.text}
                </p>

                <div className="mt-7 inline-flex items-center gap-2 font-bold">
                  Learn more
                  <span className="text-xl">→</span>
                </div>

              </div>

            </div>
          ))}

        </div>

        {/* Bottom CTA */}
        <div className="mt-16 bg-[#254F1A] rounded-[2rem] p-10 lg:p-14 flex flex-col lg:flex-row items-center justify-between gap-8">

          <div>
            <h3 className="text-3xl lg:text-4xl font-extrabold text-white">
              Ready to create your link?
            </h3>

            <p className="text-white/70 mt-3">
              Build your personalized profile in minutes.
            </p>
          </div>

          <a
            href="/generate"
            className="bg-[#E9FF66] text-black px-8 py-4 rounded-full font-bold whitespace-nowrap hover:scale-105 transition"
          >
            Get started
          </a>

        </div>

      </div>
    </section>
  );
}
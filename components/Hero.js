export default function Hero() {
  const cards = [
    {
      name: "Chanchal",
      username: "@chanchal",
      bio: "Full Stack Web Developer",
      links: ["Instagram", "GitHub", "LinkedIn"],
      bg: "bg-[#E9FF66]",
    },
    {
      name: "Creative Studio",
      username: "@creativestudio",
      bio: "Design • Create • Inspire",
      links: ["Portfolio", "Instagram", "YouTube"],
      bg: "bg-[#FFB7D5]",
    },
    {
      name: "Tech Creator",
      username: "@techcreator",
      bio: "Coding & Technology",
      links: ["GitHub", "YouTube", "Blog"],
      bg: "bg-[#E8D5FF]",
    },
    {
      name: "Business",
      username: "@mybusiness",
      bio: "Build your online presence",
      links: ["Website", "Instagram", "Contact"],
      bg: "bg-[#B7E4FF]",
    },
  ];

  return (
    <section className="bg-[#254F1A] min-h-[90vh] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-20 grid lg:grid-cols-2 gap-12 items-center">

        {/* LEFT */}
        <div className="text-center lg:text-left">

          <p className="text-white font-bold mb-5 tracking-wide">
            LINK IN BIO
          </p>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-[#E9FF66] leading-[0.95]">
            Everything you are.
            <br />
            In one simple link.
          </h1>

          <p className="text-white text-lg lg:text-xl mt-7 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            Share everything you create, sell and love with one simple,
            customizable link.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">

            <a
              href="/generate"
              className="bg-[#E9FF66] text-black px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition"
            >
              Get started for free
            </a>

            <a
              href="#features"
              className="bg-white text-black px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition"
            >
              Explore features
            </a>

          </div>

          <p className="text-white/70 text-sm mt-5">
            Free to get started. No credit card required.
          </p>

        </div>

        {/* RIGHT - SCROLLING CARDS */}
        <div className="relative h-[620px] overflow-hidden flex justify-center">

          {/* Top fade */}
          <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-[#254F1A] to-transparent z-20 pointer-events-none" />

          {/* Bottom fade */}
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#254F1A] to-transparent z-20 pointer-events-none" />

          {/* Animated Cards */}
          <div className="animate-scroll space-y-6 w-[320px]">

            {[...cards, ...cards].map((card, index) => (
              <div
                key={index}
                className={`${card.bg} rounded-[28px] p-6 shadow-2xl`}
              >

                {/* Profile */}
                <div className="flex items-center gap-4">

                  <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center text-white text-xl font-bold">
                    {card.name.charAt(0)}
                  </div>

                  <div>
                    <h3 className="font-extrabold text-xl">
                      {card.name}
                    </h3>

                    <p className="text-sm text-gray-700">
                      {card.username}
                    </p>
                  </div>

                </div>

                {/* Bio */}
                <p className="mt-5 font-medium text-gray-800">
                  {card.bio}
                </p>

                {/* Links */}
                <div className="space-y-3 mt-5">

                  {card.links.map((link) => (
                    <div
                      key={link}
                      className="bg-white border-2 border-black rounded-xl py-3 text-center font-bold"
                    >
                      {link}
                    </div>
                  ))}

                </div>

              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}
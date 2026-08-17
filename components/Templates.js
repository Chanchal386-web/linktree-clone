"use client";

export default function Templates() {
  const templates = [
    {
      name: "Creator",
      username: "@creator",
      bio: "Content creator & storyteller",
      color: "bg-[#E9FF66]",
      links: ["Instagram", "YouTube", "TikTok"],
    },
    {
      name: "Business",
      username: "@mybusiness",
      bio: "Building something great",
      color: "bg-[#E8D5FF]",
      links: ["Website", "Instagram", "Contact"],
    },
    {
      name: "Artist",
      username: "@creativeartist",
      bio: "Art • Design • Creativity",
      color: "bg-[#FFB7D5]",
      links: ["Portfolio", "Instagram", "Shop"],
    },
    {
      name: "Developer",
      username: "@developer",
      bio: "Full Stack Web Developer",
      color: "bg-[#B7E4FF]",
      links: ["GitHub", "LinkedIn", "Portfolio"],
    },
    {
      name: "Influencer",
      username: "@influencer",
      bio: "Lifestyle & daily inspiration",
      color: "bg-[#FFD6A5]",
      links: ["Instagram", "YouTube", "TikTok"],
    },
    {
      name: "Photographer",
      username: "@photographer",
      bio: "Capturing beautiful moments",
      color: "bg-[#D9F99D]",
      links: ["Portfolio", "Instagram", "Contact"],
    },
    {
      name: "Musician",
      username: "@musician",
      bio: "Music • Live • Create",
      color: "bg-[#DDD6FE]",
      links: ["Spotify", "YouTube", "Instagram"],
    },
    {
      name: "Minimal",
      username: "@minimal",
      bio: "Simple. Clean. Focused.",
      color: "bg-[#F3F3F1]",
      links: ["Website", "Instagram", "Email"],
    },
  ];

  // Duplicate cards for infinite scrolling
  const scrollingTemplates = [...templates, ...templates];

  return (
    <section className="bg-white py-24 overflow-hidden">

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto">

          <p className="text-green-700 font-bold uppercase tracking-wider">
            Templates
          </p>

          <h2 className="text-5xl lg:text-6xl font-extrabold text-black mt-4 leading-tight">
            Start with a style
            <br />
            that feels like you.
          </h2>

          <p className="text-gray-600 text-lg mt-6">
            Choose a design that matches your personality, brand or business
            and make it your own.
          </p>

        </div>

        {/* Scrolling Cards */}
        <div className="relative mt-16">

          {/* Left Fade */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />

          {/* Right Fade */}
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

          <div className="template-scroll flex gap-6 w-max">

            {scrollingTemplates.map((template, index) => (

              <div
                key={`${template.name}-${index}`}
                className={`${template.color} w-[280px] sm:w-[310px] rounded-[2rem] p-5 shrink-0 shadow-sm hover:-translate-y-2 transition duration-300`}
              >

                {/* Mini Profile */}
                <div className="bg-white rounded-[1.5rem] p-5 shadow-md">

                  {/* Avatar */}
                  <div className="flex justify-center">

                    <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center text-white font-bold text-xl">
                      {template.name.charAt(0)}
                    </div>

                  </div>

                  {/* Name */}
                  <h3 className="text-center font-extrabold text-lg mt-4">
                    {template.name}
                  </h3>

                  {/* Username */}
                  <p className="text-center text-gray-500 text-sm">
                    {template.username}
                  </p>

                  {/* Bio */}
                  <p className="text-center text-gray-700 text-sm mt-2">
                    {template.bio}
                  </p>

                  {/* Links */}
                  <div className="space-y-2 mt-5">

                    {template.links.map((link) => (
                      <div
                        key={link}
                        className="bg-gray-100 border border-gray-200 rounded-xl py-3 text-center text-sm font-bold"
                      >
                        {link}
                      </div>
                    ))}

                  </div>

                </div>

                {/* Template Name */}
                <div className="mt-5">

                  <h3 className="text-2xl font-extrabold text-black">
                    {template.name}
                  </h3>

                  <p className="text-gray-700 mt-1 text-sm">
                    {template.bio}
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

        {/* CTA */}
        <div className="text-center mt-14">

          <a
            href="/generate"
            className="inline-block bg-black text-white px-8 py-4 rounded-full font-bold hover:scale-105 transition"
          >
            Create your own
          </a>

        </div>

      </div>

    </section>
  );
}
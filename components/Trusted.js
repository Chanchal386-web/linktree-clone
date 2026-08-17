export default function Trusted() {
  const brands = [
    "CREATORS",
    "BUSINESS",
    "MUSICIANS",
    "ARTISTS",
    "INFLUENCERS",
    "STARTUPS",
    "DESIGNERS",
    "DEVELOPERS",
  ];

  const scrollingBrands = [...brands, ...brands];

  return (
    <section className="bg-[#E9FF66] py-24 overflow-hidden">

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Heading */}
        <div className="text-center">

          <p className="text-green-800 font-bold uppercase tracking-wider">
            Trusted by millions
          </p>

          <h2 className="text-5xl lg:text-6xl font-extrabold text-black mt-4">
            One link.
            <br />
            Endless possibilities.
          </h2>

          <p className="text-gray-800 text-lg mt-6 max-w-2xl mx-auto">
            Creators, businesses and brands use one simple link to connect
            their audience with everything they do.
          </p>

        </div>

        {/* Moving Brands */}
        <div className="mt-16 overflow-hidden">

          <div className="trusted-scroll flex gap-5 w-max">

            {scrollingBrands.map((brand, index) => (
              <div
                key={`${brand}-${index}`}
                className="bg-white border-2 border-black rounded-full px-8 py-4 font-extrabold text-lg whitespace-nowrap"
              >
                {brand}
              </div>
            ))}

          </div>

        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mt-16">

          <div className="bg-white rounded-3xl p-7 text-center border-2 border-black">
            <h3 className="text-4xl lg:text-5xl font-extrabold">
              50M+
            </h3>
            <p className="mt-2 text-gray-600">
              Users
            </p>
          </div>

          <div className="bg-white rounded-3xl p-7 text-center border-2 border-black">
            <h3 className="text-4xl lg:text-5xl font-extrabold">
              190+
            </h3>
            <p className="mt-2 text-gray-600">
              Countries
            </p>
          </div>

          <div className="bg-white rounded-3xl p-7 text-center border-2 border-black">
            <h3 className="text-4xl lg:text-5xl font-extrabold">
              1B+
            </h3>
            <p className="mt-2 text-gray-600">
              Clicks
            </p>
          </div>

          <div className="bg-white rounded-3xl p-7 text-center border-2 border-black">
            <h3 className="text-4xl lg:text-5xl font-extrabold">
              99.9%
            </h3>
            <p className="mt-2 text-gray-600">
              Uptime
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}
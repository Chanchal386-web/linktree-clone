export default function Showcase() {
  return (
    <section className="bg-[#F5F5F3] py-24 overflow-hidden">

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT - Profile Preview */}
          <div className="flex justify-center">

            <div className="relative">

              {/* Background Shapes */}
              <div className="absolute -top-10 -left-10 w-28 h-28 bg-[#E9FF66] rounded-full" />

              <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-[#FFB7D5] rounded-full" />

              {/* Profile Card */}
              <div className="relative z-10 bg-white w-[330px] sm:w-[370px] rounded-[35px] p-7 shadow-2xl border border-gray-200">

                {/* Profile */}
                <div className="text-center">

                  <div className="w-24 h-24 mx-auto rounded-full bg-[#254F1A] flex items-center justify-center text-white text-3xl font-extrabold">
                    C
                  </div>

                  <h3 className="text-2xl font-extrabold mt-4">
                    Chanchal Sahu
                  </h3>

                  <p className="text-gray-500">
                    @chanchal
                  </p>

                  <p className="text-gray-700 text-sm mt-3">
                    Full Stack Web Developer
                  </p>

                </div>

                {/* Links */}
                <div className="space-y-3 mt-7">

                  <a
                    href="#"
                    className="block bg-[#E9FF66] border-2 border-black rounded-xl p-4 text-center font-bold hover:scale-[1.02] transition"
                  >
                    Instagram
                  </a>

                  <a
                    href="#"
                    className="block bg-white border-2 border-black rounded-xl p-4 text-center font-bold hover:scale-[1.02] transition"
                  >
                    YouTube
                  </a>

                  <a
                    href="#"
                    className="block bg-white border-2 border-black rounded-xl p-4 text-center font-bold hover:scale-[1.02] transition"
                  >
                    GitHub
                  </a>

                  <a
                    href="#"
                    className="block bg-white border-2 border-black rounded-xl p-4 text-center font-bold hover:scale-[1.02] transition"
                  >
                    LinkedIn
                  </a>

                  <a
                    href="#"
                    className="block bg-white border-2 border-black rounded-xl p-4 text-center font-bold hover:scale-[1.02] transition"
                  >
                    My Website
                  </a>

                </div>

                {/* Branding */}
                <div className="text-center mt-7">
                  <span className="font-extrabold text-lg">
                    Linktree
                  </span>
                </div>

              </div>

            </div>

          </div>

          {/* RIGHT - Content */}
          <div>

            <p className="text-green-700 font-bold uppercase tracking-wider">
              Showcase yourself
            </p>

            <h2 className="text-5xl lg:text-6xl font-extrabold text-black mt-4 leading-tight">
              Your whole world.
              <br />
              One link.
            </h2>

            <p className="text-gray-600 text-lg mt-7 leading-relaxed max-w-xl">
              Create a personalized page where people can discover everything
              you create, share and love. From social media to your portfolio,
              put it all in one place.
            </p>

            {/* Points */}
            <div className="space-y-5 mt-9">

              <div className="flex gap-4 items-start">

                <div className="w-10 h-10 rounded-full bg-[#E9FF66] flex items-center justify-center font-bold">
                  ✓
                </div>

                <div>
                  <h3 className="font-bold text-xl">
                    Add all your links
                  </h3>

                  <p className="text-gray-600 mt-1">
                    Instagram, YouTube, GitHub, LinkedIn and more.
                  </p>
                </div>

              </div>

              <div className="flex gap-4 items-start">

                <div className="w-10 h-10 rounded-full bg-[#FFB7D5] flex items-center justify-center font-bold">
                  ✓
                </div>

                <div>
                  <h3 className="font-bold text-xl">
                    Make it yours
                  </h3>

                  <p className="text-gray-600 mt-1">
                    Customize your profile and make it unique.
                  </p>
                </div>

              </div>

              <div className="flex gap-4 items-start">

                <div className="w-10 h-10 rounded-full bg-[#E8D5FF] flex items-center justify-center font-bold">
                  ✓
                </div>

                <div>
                  <h3 className="font-bold text-xl">
                    Share everywhere
                  </h3>

                  <p className="text-gray-600 mt-1">
                    Put your link in your bio, social profiles and anywhere
                    your audience finds you.
                  </p>
                </div>

              </div>

            </div>

            <a
              href="/generate"
              className="inline-block mt-10 bg-black text-white px-8 py-4 rounded-full font-bold hover:scale-105 transition"
            >
              Create your Linktree
            </a>

          </div>

        </div>

      </div>

    </section>
  );
}
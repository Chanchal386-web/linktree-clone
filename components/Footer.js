export default function Footer() {
  return (
    <footer className="bg-[#E9FF66] text-black">

      {/* CTA */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 text-center">

        <h2 className="text-5xl lg:text-7xl font-extrabold leading-tight">
          Everything you are.
          <br />
          In one simple link.
        </h2>

        <p className="text-lg mt-6 max-w-xl mx-auto">
          Create your free Linktree and share everything you are with the
          world.
        </p>

        <a
          href="/generate"
          className="inline-block mt-8 bg-black text-white px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition"
        >
          Get started for free
        </a>

      </div>

      {/* Footer Links */}
      <div className="border-t border-black/20">

        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12">

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">

            {/* Logo */}
            <div>
              <h3 className="text-3xl font-extrabold">
                Linktree
              </h3>

              <p className="mt-4 text-gray-800 max-w-xs">
                Share everything you are, all from one simple link.
              </p>
            </div>

            {/* Product */}
            <div>
              <h4 className="font-bold text-lg">
                Product
              </h4>

              <div className="mt-4 space-y-3 text-gray-800">
                <p>Features</p>
                <p>Templates</p>
                <p>Analytics</p>
                <p>Pricing</p>
              </div>
            </div>

            {/* Resources */}
            <div>
              <h4 className="font-bold text-lg">
                Resources
              </h4>

              <div className="mt-4 space-y-3 text-gray-800">
                <p>Blog</p>
                <p>Help Center</p>
                <p>Guides</p>
                <p>Community</p>
              </div>
            </div>

            {/* Social */}
            <div>
              <h4 className="font-bold text-lg">
                Follow us
              </h4>

              <div className="mt-4 flex gap-3">

                <div className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center font-bold">
                  f
                </div>

                <div className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center font-bold">
                  X
                </div>

                <div className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center font-bold">
                  in
                </div>

                <div className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center font-bold">
                  ▶
                </div>

              </div>
            </div>

          </div>

          {/* Bottom */}
          <div className="border-t border-black/20 mt-12 pt-6 flex flex-col md:flex-row justify-between gap-4 text-sm">

            <p>
              © 2026 Linktree Clone. All rights reserved.
            </p>

            <p>
              Built with Next.js + MongoDB
            </p>

          </div>

        </div>

      </div>

    </footer>
  );
}
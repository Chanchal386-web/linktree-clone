export default function Analytics() {
  return (
    <section className="bg-[#254F1A] py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Left Content */}
          <div className="text-center lg:text-left">

            <p className="text-[#E9FF66] font-bold uppercase tracking-wider">
              Analytics
            </p>

            <h2 className="text-5xl lg:text-6xl font-extrabold text-white mt-4 leading-tight">
              Know what
              <br />
              gets noticed.
            </h2>

            <p className="text-white/80 text-lg mt-7 max-w-xl leading-relaxed mx-auto lg:mx-0">
              Understand how people interact with your links. Track visits,
              clicks and engagement so you can see what your audience loves.
            </p>

            <a
              href="/generate"
              className="inline-block mt-9 bg-[#E9FF66] text-black px-8 py-4 rounded-full font-bold hover:scale-105 transition"
            >
              Get started
            </a>

          </div>

          {/* Analytics Dashboard */}
          <div className="bg-white rounded-[2rem] p-6 shadow-2xl">

            {/* Header */}
            <div className="flex justify-between items-center">

              <div>
                <p className="text-sm text-gray-500">
                  Total views
                </p>

                <h3 className="text-4xl font-extrabold text-black mt-1">
                  24,892
                </h3>
              </div>

              <div className="bg-[#E9FF66] px-4 py-2 rounded-full font-bold text-sm">
                +24.8%
              </div>

            </div>

            {/* Chart */}
            <div className="mt-10 h-48 flex items-end gap-3">

              <div className="bg-[#254F1A] rounded-t-lg w-full h-[35%]" />
              <div className="bg-[#254F1A] rounded-t-lg w-full h-[48%]" />
              <div className="bg-[#254F1A] rounded-t-lg w-full h-[42%]" />
              <div className="bg-[#254F1A] rounded-t-lg w-full h-[65%]" />
              <div className="bg-[#254F1A] rounded-t-lg w-full h-[58%]" />
              <div className="bg-[#254F1A] rounded-t-lg w-full h-[78%]" />
              <div className="bg-[#254F1A] rounded-t-lg w-full h-[90%]" />

            </div>

            {/* Days */}
            <div className="flex justify-between text-xs text-gray-500 mt-3">
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
              <span>Sun</span>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 mt-8">

              <div className="bg-gray-100 rounded-xl p-4">
                <p className="text-xs text-gray-500">
                  Clicks
                </p>

                <p className="text-xl font-bold mt-1">
                  8,420
                </p>
              </div>

              <div className="bg-gray-100 rounded-xl p-4">
                <p className="text-xs text-gray-500">
                  Visitors
                </p>

                <p className="text-xl font-bold mt-1">
                  5,280
                </p>
              </div>

              <div className="bg-gray-100 rounded-xl p-4">
                <p className="text-xs text-gray-500">
                  CTR
                </p>

                <p className="text-xl font-bold mt-1">
                  32.4%
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
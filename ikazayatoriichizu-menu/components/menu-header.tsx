export function MenuHeader() {
  return (
    <header className="relative overflow-hidden bg-[#5c2e1a] py-20">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-40 h-40 rounded-full bg-orange-600 blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 rounded-full bg-yellow-600 blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-6">
          <div className="inline-block p-4 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl mb-6 shadow-lg">
            <svg className="w-8 h-8 text-orange-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2 1m2-1l-2-1m2 1v2.5"
              />
            </svg>
          </div>
        </div>
        <h1 className="text-6xl sm:text-7xl font-bold mb-2 text-balance text-[#ffd700]">IZAKAYA</h1>
        <h2 className="text-5xl sm:text-6xl font-bold mb-6 text-balance text-[#ffd700]">TORI ICHIZU</h2>
        <div className="w-24 h-1 bg-[#ff6600] mx-auto mb-6"></div>
        <p className="text-lg sm:text-xl text-[#f5ede0] max-w-2xl mx-auto text-balance mb-8">
          Authentic Japanese Grilled Chicken & Traditional Izakaya Cuisine
        </p>
        <div className="flex justify-center gap-6 text-[#f5ede0]">
          <div className="text-center">
            <p className="text-sm opacity-70">Hours</p>
            <p className="font-semibold text-[#ff6600]">5PM - 11PM</p>
          </div>
          <div className="w-px bg-[#ff6600] opacity-30"></div>
          <div className="text-center">
            <p className="text-sm opacity-70">Location</p>
            <p className="font-semibold text-[#ff6600]">Tokyo, Japan</p>
          </div>
        </div>
      </div>
    </header>
  )
}

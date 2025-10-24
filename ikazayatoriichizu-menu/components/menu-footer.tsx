export function MenuFooter() {
  return (
    <footer className="bg-[#5c2e1a] text-[#f5ede0] mt-20 border-t border-[#8b4513]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-bold mb-4 text-[#ff6600]">IZAKAYA TORI ICHIZU</h3>
            <p className="text-sm opacity-80">
              Experience authentic Japanese izakaya dining with premium grilled chicken and traditional cuisine.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-[#ff6600]">Hours</h4>
            <ul className="text-sm space-y-2 opacity-80">
              <li>Monday - Thursday: 5PM - 11PM</li>
              <li>Friday - Saturday: 5PM - 12AM</li>
              <li>Sunday: 5PM - 10PM</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-[#ff6600]">Contact</h4>
            <ul className="text-sm space-y-2 opacity-80">
              <li>📞 (02) 8362 0676</li>
              <li>📧 ph.toriichizu01@gmail.com</li>
              <li>📍 Izakaya Tori-Ichizu, 47 Polaris, Makati City, 1209 Metro Manila</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-[#8b4513] pt-8 text-center text-sm opacity-70">
          <p>&copy; 2025 IZAKAYA TORI ICHIZU. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

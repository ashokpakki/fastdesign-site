export default function Footer() {
  return (
    <footer className="w-full bg-slate-800 text-slate-300">
      <div className="max-w-7xl mx-auto px-6 py-15">
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-15">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center">
                <img src="about/logo.jpg" />
              </div>
              <h3 className="text-2xl font-black text-white">FastDesign</h3>
            </div>

            <p className="text-slate-400 leading-relaxed">
              Join <span className="text-white font-semibold">500+</span>{" "}
              Photographers and Small Businesses who are delivering albums
              superfast with our help.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">About</h4>
            <ul className="space-y-3">
              {["Works", "Team", "Contact"].map((item) => (
                <li key={item}>
                  <a href={`#`} className="hover:text-white transition">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-3 text-slate-400">
              <li>Wedding Photo Editing</li>
              <li>Portrait Retouching</li>
              <li>Event Photo Editing</li>
              <li>Product Photo Editing</li>
              <li>Family Photo Editing</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-slate-400">
              <li className="font-medium text-white">📞 89775 69985</li>
              <li>📧 fastdesignindia@gmail.com</li>
              <li className="text-sm leading-relaxed">
                📍 Rajam RTC complex backside, near Narayana School, Andhra
                Pradesh, Vizianagaram Dist, PIN: 532127
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-16 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
            <p>© FastDesign 2026 — All rights reserved</p>

            <p>
              Website Designed by{" "}
              <a
                href="https://ashok-pakki.vercel.app/"
                target="_blank"
                className="text-slate-300 hover:text-white transition"
              >
                Anonymous
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

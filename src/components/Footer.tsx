import { FOOTER_LINKS, SOCIALS } from '../utils/constants'
import { btn, glow } from '../utils/styles'

const Footer = () => {
  return (
    <footer className="relative bg-[#070018] text-white overflow-hidden border-t border-purple-500/20">

      <div className={glow.topRight} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">

        {/* Top */}
        <div className="py-16 grid grid-cols-1 lg:grid-cols-5 gap-12">

          {/* Brand */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <div>
              <p className="text-2xl font-extrabold tracking-tight">ILE<span className="text-purple-400">RA</span></p>
              <p className="text-gray-400 text-sm leading-relaxed mt-3 max-w-xs">
                Your AI-powered health assistant that guides, connects, and supports you to make smarter health decisions — anytime, anywhere.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button className={btn.store}>
                <img src="apple.png" className="w-5 h-5" alt="Apple" />
                <div className="text-left">
                  <p className="text-xs text-gray-400 leading-none">Download on the</p>
                  <p className="font-semibold text-xs mt-0.5">App Store</p>
                </div>
              </button>
              <button className={btn.store}>
                <img src="play.png" className="w-5 h-5" alt="Google Play" />
                <div className="text-left">
                  <p className="text-xs text-gray-400 leading-none">GET IT ON</p>
                  <p className="font-semibold text-xs mt-0.5">Google Play</p>
                </div>
              </button>
            </div>
            <div className="flex items-center gap-3">
              {SOCIALS.map((s) => (
                <a key={s.label} href={s.href} aria-label={s.label} className={btn.icon}>
                  <img src={s.icon} alt={s.label} className="w-4 h-4 [filter:invert(1)_opacity(0.7)]" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-8">
            {Object.entries(FOOTER_LINKS).map(([category, links]) => (
              <div key={category}>
                <p className="text-white font-bold text-sm mb-4 tracking-wide">{category}</p>
                <ul className="flex flex-col gap-2.5">
                  {links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} className="text-gray-400 text-sm hover:text-purple-300 transition">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-purple-500/20" />

        {/* Bottom */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} ILERA Health Technologies. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-purple-300 transition">Privacy Policy</a>
            <a href="#" className="hover:text-purple-300 transition">Terms of Service</a>
            <a href="#" className="hover:text-purple-300 transition">Cookie Settings</a>
          </div>
        </div>

      </div>
    </footer>
  )
}

export default Footer
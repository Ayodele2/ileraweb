import React from 'react'

const footerLinks = {
  Product: [
    { label: 'Features', href: '#' },
    { label: 'How it Works', href: '#' },
    { label: 'Pricing', href: '#' },
    { label: 'Download', href: '#' },
  ],
  Company: [
    { label: 'About Us', href: '#' },
    { label: 'Meet the Team', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Press', href: '#' },
  ],
  Support: [
    { label: 'Help Center', href: '#' },
    { label: 'Contact Us', href: '#' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
  ],
}

const socials = [
  { icon: 'twitter.png', label: 'Twitter', href: '#' },
  { icon: 'linkedin.png', label: 'LinkedIn', href: '#' },
  { icon: 'instagram.png', label: 'Instagram', href: '#' },
  { icon: 'facebook.png', label: 'Facebook', href: '#' },
]

const Footer = () => {
  return (
    <footer className="relative bg-[#070018] text-white overflow-hidden border-t border-purple-500/20">

      {/* Background glow */}
      <div className="absolute top-[-100px] right-[-100px] w-[400px] h-[400px] rounded-full bg-purple-700/10 blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">

        {/* Top section */}
        <div className="py-16 grid grid-cols-1 lg:grid-cols-5 gap-12">

          {/* Brand column */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <div>
              <p className="text-2xl font-extrabold tracking-tight">
                ILE<span className="text-purple-400">RA</span>
              </p>
              <p className="text-gray-400 text-sm leading-relaxed mt-3 max-w-xs">
                Your AI-powered health assistant that guides, connects, and supports you to make smarter health decisions — anytime, anywhere.
              </p>
            </div>

            {/* Store buttons */}
            <div className="flex flex-wrap gap-3">
              <button className="inline-flex items-center gap-3 bg-black border border-gray-700 rounded-xl px-4 py-2.5 hover:border-purple-500 transition">
                <img src="apple.png" className="w-5 h-5" alt="Apple" />
                <div className="text-left">
                  <p className="text-xs text-gray-400 leading-none">Download on the</p>
                  <p className="font-semibold text-xs mt-0.5">App Store</p>
                </div>
              </button>
              <button className="inline-flex items-center gap-3 bg-black border border-gray-700 rounded-xl px-4 py-2.5 hover:border-purple-500 transition">
                <img src="play.png" className="w-5 h-5" alt="Google Play" />
                <div className="text-left">
                  <p className="text-xs text-gray-400 leading-none">GET IT ON</p>
                  <p className="font-semibold text-xs mt-0.5">Google Play</p>
                </div>
              </button>
            </div>

            {/* Socials */}
            <div className="flex items-center gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 flex items-center justify-center rounded-lg border border-purple-500/30 bg-purple-600/10 hover:bg-purple-600/30 hover:border-purple-400 transition"
                >
                  <img src={s.icon} alt={s.label} className="w-4 h-4 [filter:invert(1)_opacity(0.7)]" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-8">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <p className="text-white font-bold text-sm mb-4 tracking-wide">{category}</p>
                <ul className="flex flex-col gap-2.5">
                  {links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-gray-400 text-sm hover:text-purple-300 transition"
                      >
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

        {/* Bottom bar */}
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
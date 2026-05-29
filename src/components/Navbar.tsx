import React, { useState, useEffect } from 'react'

const links = [
  { label: 'Features', href: '#' },
  { label: 'How It Works', href: '#' },
  { label: 'Why ILERA', href: '#' },
  { label: 'For Providers', href: '#' },
  { label: 'About Us', href: '#' },
]

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // Shrink/blur navbar on scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      {/* 💡 If sticky isn't working, a parent has overflow:hidden. Either remove it,
           or swap "sticky top-0" → "fixed top-0 left-0 right-0" and add pt-20 to the next sibling */}
      <nav
        className={`w-full sticky top-0 z-50 transition-all duration-300
          ${scrolled
            ? 'bg-[#050014]/90 backdrop-blur-md border-b border-purple-900/40 shadow-lg shadow-purple-950/30 py-0'
            : 'bg-[#050014] border-b border-purple-900/30 py-0'
          }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className={`flex items-center justify-between transition-all duration-300 ${scrolled ? 'h-16' : 'h-20'}`}>

            {/* ── Logo ── */}
            <a href="#" className="flex items-center gap-3 group flex-shrink-0">
              <div className="transition-transform duration-300 group-hover:scale-110">
                <img src="logoo.png" alt="ILERA logo" className="w-10 h-10" />
              </div>
              <div>
                <h1 className="text-white font-bold text-2xl tracking-wide group-hover:text-purple-300 transition-colors duration-200">
                  ILERA
                </h1>
                <p className="text-gray-400 text-[11px] -mt-1">Smart Health Assistant</p>
              </div>
            </a>

            {/* ── Desktop Nav Links ── */}
            <div className="hidden md:flex items-center gap-8 text-sm">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="relative text-gray-300 hover:text-purple-400 transition-colors duration-200 py-1
                    after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px]
                    after:bg-purple-400 after:rounded-full after:transition-all after:duration-300
                    hover:after:w-full"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* ── Desktop CTA ── */}
            <div className="hidden md:block">
              <button className="px-6 py-2.5 rounded-2xl border border-purple-500 text-white text-sm font-medium
                bg-purple-500/10 hover:bg-purple-500/25 active:scale-95
                shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_28px_rgba(168,85,247,0.55)]
                transition-all duration-200">
                Get the App
              </button>
            </div>

            {/* ── Mobile Hamburger ── */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5 rounded-lg
                border border-purple-500/30 bg-purple-500/10 hover:bg-purple-500/20 transition"
            >
              <span className={`block w-5 h-0.5 bg-white rounded-full transition-all duration-300 origin-center
                ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block w-5 h-0.5 bg-white rounded-full transition-all duration-300
                ${menuOpen ? 'opacity-0 scale-x-0' : ''}`} />
              <span className={`block w-5 h-0.5 bg-white rounded-full transition-all duration-300 origin-center
                ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>

          </div>
        </div>

        {/* ── Mobile Menu ── */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out
            ${menuOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'}`}
        >
          <div className="px-6 pb-6 pt-2 flex flex-col gap-1 border-t border-purple-900/30 bg-[#050014]/95 backdrop-blur-md">
            {links.map((link, index) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                style={{ transitionDelay: menuOpen ? `${index * 50}ms` : '0ms' }}
                className={`text-gray-300 hover:text-purple-400 hover:bg-purple-500/10 px-4 py-3 rounded-xl
                  text-sm font-medium transition-all duration-200
                  ${menuOpen ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'}`}
              >
                {link.label}
              </a>
            ))}

            <button className="mt-4 w-full px-6 py-3 rounded-2xl border border-purple-500 text-white text-sm font-semibold
              bg-purple-500/10 hover:bg-purple-500/25 active:scale-95
              shadow-[0_0_20px_rgba(168,85,247,0.3)]
              transition-all duration-200">
              Get the App
            </button>
          </div>
        </div>
      </nav>
    </>
  )
}

export default Navbar
import { useState, useEffect } from 'react'
import { NAV_LINKS } from '../utils/constants'
import { btn } from '../utils/styles'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState<boolean>(false)
  const [scrolled, setScrolled] = useState<boolean>(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <nav className={`w-full sticky top-0 z-50 transition-all duration-300
      ${scrolled
        ? 'bg-[#050014]/90 backdrop-blur-md border-b border-purple-900/40 shadow-lg shadow-purple-950/30'
        : 'bg-[#050014] border-b border-purple-900/30'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className={`flex items-center justify-between transition-all duration-300 ${scrolled ? 'h-16' : 'h-20'}`}>

          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group flex-shrink-0">
            <img src="logoo.png" alt="ILERA logo" className="w-10 h-10 transition-transform duration-300 group-hover:scale-110" />
            <div>
              <h1 className="text-white font-bold text-2xl tracking-wide group-hover:text-purple-300 transition-colors duration-200">ILERA</h1>
              <p className="text-gray-400 text-[11px] -mt-1">Smart Health Assistant</p>
            </div>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8 text-sm">
            {NAV_LINKS.map((link) => (
              <a key={link.label} href={link.href}
                className="relative text-gray-300 hover:text-purple-400 transition-colors duration-200 py-1
                  after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px]
                  after:bg-purple-400 after:rounded-full after:transition-all after:duration-300
                  hover:after:w-full">
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <button className={`${btn.outline} border-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_28px_rgba(168,85,247,0.55)]`}>
              Get the App
            </button>
          </div>

          {/* Hamburger */}
          <button onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu"
            className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5 rounded-lg border border-purple-500/30 bg-purple-500/10 hover:bg-purple-500/20 transition">
            <span className={`block w-5 h-0.5 bg-white rounded-full transition-all duration-300 origin-center ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-5 h-0.5 bg-white rounded-full transition-all duration-300 ${menuOpen ? 'opacity-0 scale-x-0' : ''}`} />
            <span className={`block w-5 h-0.5 bg-white rounded-full transition-all duration-300 origin-center ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${menuOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="px-6 pb-6 pt-2 flex flex-col gap-1 border-t border-purple-900/30 bg-[#050014]/95 backdrop-blur-md">
          {NAV_LINKS.map((link, index) => (
            <a key={link.label} href={link.href} onClick={() => setMenuOpen(false)}
              style={{ transitionDelay: menuOpen ? `${index * 50}ms` : '0ms' }}
              className={`text-gray-300 hover:text-purple-400 hover:bg-purple-500/10 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200
                ${menuOpen ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'}`}>
              {link.label}
            </a>
          ))}
          <button className={`mt-4 w-full justify-center ${btn.outline} border-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.3)]`}>
            Get the App
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
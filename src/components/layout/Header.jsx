import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

const navItems = [
  { label: '首页', path: '/' },
  { label: '队员', path: '/team' },
  { label: '训练', path: '/training' },
  { label: '比赛', path: '/matches' },
]

function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-dark/95 backdrop-blur-sm py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-3"
        >
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-white/30 flex items-center justify-center overflow-hidden hover:border-primary transition-colors">
            <img src="/logo.webp" alt="Logo" className="w-full h-full object-cover" fetchpriority="high" />
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-2">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `relative px-5 py-2 text-sm tracking-[0.15em] transition-colors ${
                  isActive
                    ? 'text-white'
                    : 'text-white/50 hover:text-white/80'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-primary rounded-full" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <button
          className="md:hidden text-white flex items-center justify-center"
          style={{ width: '44px', height: '44px' }}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="菜单"
        >
          <div className="flex flex-col items-center gap-1.5">
            <div
              className={`w-5 h-0.5 bg-white transition-all ${
                menuOpen ? 'rotate-45 translate-y-2' : ''
              }`}
            />
            <div
              className={`w-5 h-0.5 bg-white transition-all ${
                menuOpen ? 'opacity-0' : ''
              }`}
            />
            <div
              className={`w-5 h-0.5 bg-white transition-all ${
                menuOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
            />
          </div>
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-dark/98 backdrop-blur-sm border-t border-white/10">
          <nav className="flex flex-col items-center py-4 gap-0">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `w-full text-center py-4 text-base tracking-[0.15em] transition-colors ${
                    isActive
                      ? 'text-white bg-white/5'
                      : 'text-white/50 hover:text-white'
                  }`
                }
                style={{ minHeight: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}

export default Header
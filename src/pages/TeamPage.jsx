import { NavLink, useLocation } from 'react-router-dom'

function TeamPage() {
  return (
    <>
      {/* 隐藏主 Layout 的 Header/Footer */}
      <style>{`
        #team-page ~ header,
        #team-page ~ footer {
          display: none !important;
        }
      `}</style>

      <div id="team-page" style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        height: '100dvh',
        zIndex: 9999,
        background: '#1a1a2e',
      }}>
        {/* 像素风格导航栏 */}
        <PixelNav />

        <iframe
          src="/pixel/index.html"
          title="Pixel Stadium"
          style={{
            width: '100%',
            height: 'calc(100% - 52px)',
            border: 'none',
            display: 'block',
          }}
        />
      </div>

      {/* 空 div 让 Layout 有内容渲染 */}
      <div style={{ display: 'none' }} />
    </>
  )
}

const navItems = [
  { to: '/', label: '首页' },
  { to: '/about', label: '关于' },
  { to: '/team', label: '队员' },
  { to: '/training', label: '训练' },
  { to: '/matches', label: '比赛' },
]

function PixelNav() {
  const location = useLocation()

  return (
    <nav
      style={{
        display: 'flex',
        justifyContent: 'flex-end',
        alignItems: 'center',
        gap: 0,
        padding: '4px 8px',
        height: '52px',
        background: '#0a0a0a',
        borderBottom: '2px solid #2a2a2a',
        fontFamily: '"WenQuanYi Bitmap Song", "Press Start 2P", monospace',
      }}
    >
      {navItems.map((item, i) => {
        const isActive = location.pathname === item.to
        return (
          <NavLink
            key={item.to}
            to={item.to}
            style={{
              minWidth: '44px',
              minHeight: '44px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '4px 12px',
              fontSize: 'clamp(0.65rem, 1.5vw, 0.8rem)',
              letterSpacing: '0.1em',
              textDecoration: 'none',
              color: isActive ? '#FFD700' : '#8B8B8B',
              background: isActive
                ? 'linear-gradient(180deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.5) 100%)'
                : 'linear-gradient(180deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.3) 100%)',
              border: '2px solid #4A4A4A',
              borderRight: i < navItems.length - 1 ? 'none' : '2px solid #4A4A4A',
              boxShadow: isActive
                ? '2px 2px 0px #FFD700, inset 0 0 0 1px rgba(255,215,0,0.2)'
                : '2px 2px 0px #2A2A2A, inset 0 0 0 1px rgba(255,255,255,0.05)',
              imageRendering: 'pixelated',
              transition: 'all 0.15s ease',
            }}
          >
            {item.label}
          </NavLink>
        )
      })}
    </nav>
  )
}

export default TeamPage

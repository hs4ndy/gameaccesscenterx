import { Outlet, NavLink, useLocation } from 'react-router-dom'

const navItems = [
  { to: '/Dashboard',   label: 'Home' },
  { to: '/Library',     label: 'Library' },
  { to: '/News',        label: 'News' },
  { to: '/Events',      label: 'Events' },
  { to: '/Info',        label: 'Info' },
  { to: '/Suggestions', label: 'Suggestions' },
]

export default function Layout() {
  const location = useLocation()

  // The home page already has the Quick Access cards, so the nav bar would be
  // redundant there. It only appears once you're inside one of the pages.
  const showNav = location.pathname !== '/Dashboard'

  return (
    <div className="flex min-h-screen flex-col bg-s0">
      {showNav && (
        <header className="shrink-0 border-b border-line bg-s1">
          <nav className="flex items-center justify-center gap-1 px-6 py-3">
            {navItems.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `rounded px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] transition-colors duration-100 ${
                    isActive
                      ? 'bg-accent/10 text-accent'
                      : 'text-fg2 hover:text-fg'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
        </header>
      )}

      {/* Pages sit in the vertical middle of whatever space is left. min-height
          rather than a fixed height, so content taller than the screen simply
          flows and scrolls instead of being cut off at the top. */}
      <main className="flex flex-1 flex-col">
        <div key={location.pathname} className="page-enter flex flex-1 flex-col justify-center">
          <Outlet />
        </div>
      </main>
    </div>
  )
}

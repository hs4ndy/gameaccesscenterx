import { Outlet, NavLink, useLocation } from 'react-router-dom'
import {
  Home, BookOpen, Newspaper, Calendar, Info, MessageSquare,
} from 'lucide-react'

const navItems = [
  { to: '/Dashboard',   label: 'Home',        Icon: Home },
  { to: '/Library',     label: 'Library',     Icon: BookOpen },
  { to: '/News',        label: 'News',        Icon: Newspaper },
  { to: '/Events',      label: 'Events',      Icon: Calendar },
  { to: '/Info',        label: 'Info',        Icon: Info },
  { to: '/Suggestions', label: 'Suggestions', Icon: MessageSquare },
]

export default function Layout() {
  const location = useLocation()

  // The home page already has the Quick Access cards, so the nav bar would be
  // redundant there — it only appears once you're inside one of the pages.
  const showNav = location.pathname !== '/Dashboard'

  return (
    <div className="flex min-h-screen flex-col bg-[#0a0a0a]">
      {showNav && (
        <header className="shrink-0 border-b border-[#1e1e1e] bg-[#111]">
          <nav className="flex items-center justify-center gap-1 px-6 py-3">
            {navItems.map(({ to, label, Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors duration-150 ${
                    isActive
                      ? 'bg-green-500/15 text-green-400 font-medium'
                      : 'text-gray-400 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                <Icon size={16} className="shrink-0" />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>
        </header>
      )}

      <main className="flex-1">
        <div key={location.pathname} className="page-enter">
          <Outlet />
        </div>
      </main>
    </div>
  )
}

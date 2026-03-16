import { useState } from 'react'
import { Outlet, NavLink, useLocation } from 'react-router-dom'
import {
  Home, BookOpen, Newspaper, Calendar, Milestone,
  Info, FlaskConical, Gamepad2, Menu, X, ChevronRight,
} from 'lucide-react'

const navItems = [
  { to: '/Dashboard', label: 'Home',     Icon: Home },
  { to: '/Library',   label: 'Library',  Icon: BookOpen },
  { to: '/News',      label: 'News',     Icon: Newspaper },
  { to: '/Events',    label: 'Events',   Icon: Calendar },
  { to: '/Memorial',  label: 'Memorial', Icon: Milestone },
  { to: '/Info',      label: 'Info',     Icon: Info },
  { to: '/Beta',      label: 'Beta',     Icon: FlaskConical },
]

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const location = useLocation()

  return (
    <div className="flex flex-col min-h-screen bg-[#0a0a0a]">
      {/* Beta banner */}
      <div className="flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-orange-600 via-red-500 to-orange-600 z-50 shrink-0">
        <span>⚠️</span>
        <span>BETA VERSION, NOT COMPLETE</span>
        <span>⚠️</span>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside
          className={`flex flex-col bg-[#111] border-r border-[#1e1e1e] transition-all duration-300 shrink-0 ${
            sidebarOpen ? 'w-52' : 'w-14'
          }`}
        >
          {/* Logo */}
          <div className="flex items-center gap-3 px-3 py-4 border-b border-[#1e1e1e]">
            <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-green-500 shrink-0">
              <Gamepad2 size={20} className="text-black" />
            </div>
            {sidebarOpen && (
              <div className="min-w-0">
                <div className="text-sm font-bold text-white leading-tight truncate">Game Access Center X</div>
                <div className="text-[10px] text-gray-500 mt-0.5">Version 0.0.7 (Beta)</div>
              </div>
            )}
          </div>

          {/* Nav label */}
          {sidebarOpen && (
            <div className="px-3 pt-4 pb-1">
              <span className="text-[10px] font-semibold tracking-widest text-green-500 uppercase">Navigation</span>
            </div>
          )}

          {/* Nav links */}
          <nav className="flex-1 px-2 py-1 space-y-0.5">
            {navItems.map(({ to, label, Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-2.5 py-2 rounded-lg text-sm transition-colors duration-150 ${
                    isActive
                      ? 'bg-green-500/15 text-green-400 font-medium'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`
                }
                title={!sidebarOpen ? label : undefined}
              >
                <Icon size={16} className="shrink-0" />
                {sidebarOpen && <span className="truncate">{label}</span>}
              </NavLink>
            ))}
          </nav>

          {/* Toggle button */}
          <button
            onClick={() => setSidebarOpen(v => !v)}
            className="flex items-center justify-center py-3 border-t border-[#1e1e1e] text-gray-500 hover:text-white transition-colors"
          >
            {sidebarOpen
              ? <ChevronRight size={16} className="rotate-180 transition-transform" />
              : <ChevronRight size={16} className="transition-transform" />
            }
          </button>
        </aside>

        {/* Main content */}
        <main className="flex-1 overflow-y-auto">
          {/* Top bar (mobile) */}
          <div className="flex items-center gap-3 px-4 py-3 border-b border-[#1e1e1e] lg:hidden">
            <button onClick={() => setSidebarOpen(v => !v)} className="text-gray-400 hover:text-white">
              <Menu size={20} />
            </button>
            <span className="font-bold text-white text-sm">GACX</span>
          </div>

          <div key={location.pathname} className="page-enter">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}

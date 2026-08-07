import { Link } from 'react-router-dom'
import { ArrowRight, ExternalLink, Gamepad2 } from 'lucide-react'
import { getItemOfTheDay, typeConfig, DEFAULT_TYPE_STYLE } from '../data/library'

export default function Dashboard() {
  const item = getItemOfTheDay()
  const cfg = item ? (typeConfig[item.type] || DEFAULT_TYPE_STYLE) : DEFAULT_TYPE_STYLE

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden px-8 py-24 text-center">
        {/* Subtle radial green glow behind text */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-96 w-96 rounded-full bg-green-500/10 blur-3xl" />
        </div>

        <div className="relative">
          <div className="mb-4 flex items-center justify-center gap-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500">
              <Gamepad2 size={26} className="text-black" />
            </div>
          </div>

          <h1 className="glow-text mb-3 text-5xl font-extrabold tracking-tight text-white md:text-6xl">
            Game Access Center X
          </h1>
          <p className="mx-auto mb-8 max-w-lg text-lg text-gray-400">
            From games to game websites, we truly have it all.
          </p>

          <Link
            to="/Library"
            className="inline-flex items-center gap-2 rounded-lg bg-green-500 px-6 py-3 text-sm font-semibold text-black transition-all hover:bg-green-400 hover:shadow-lg hover:shadow-green-500/25 active:scale-95"
          >
            Browse Library
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Item of the Day — hidden if the library is empty */}
      {item && (
        <section className="px-8 py-10">
          <div className="mx-auto max-w-2xl">
            <div className="mb-4 flex items-center gap-2">
              <span className="text-sm font-semibold text-white">
                {item.type} of the Day
              </span>
              <span className="ml-1 rounded-full bg-[#1e1e1e] px-2 py-0.5 text-xs text-gray-400">
                Featured today · Changes daily
              </span>
            </div>

            <div className={`card-hover rounded-xl border border-[#2a2a2a] bg-[#141414] p-6`}>
              <div className="flex items-start gap-4">
                <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl text-2xl ${cfg.bg}`}>
                  {cfg.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-xl font-bold text-white">{item.title}</h2>
                  </div>
                  <p className="mt-1 text-sm text-gray-400">{item.description}</p>
                  <span className={`mt-2 inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${cfg.color} ${cfg.bg}`}>
                    {item.type}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-3">
                {item.internal ? (
                  <Link
                    to={item.url}
                    className="inline-flex items-center gap-2 rounded-lg bg-green-500 px-4 py-2 text-sm font-semibold text-black hover:bg-green-400 transition-colors"
                  >
                    Play Now
                    <ArrowRight size={14} />
                  </Link>
                ) : (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-green-500 px-4 py-2 text-sm font-semibold text-black hover:bg-green-400 transition-colors"
                  >
                    Visit Site
                    <ExternalLink size={14} />
                  </a>
                )}
                <Link
                  to="/Library"
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  See all →
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Quick links */}
      <section className="px-8 pb-16">
        <div className="mx-auto max-w-2xl">
          <h2 className="mb-4 text-sm font-semibold text-gray-500 uppercase tracking-wider">Quick Access</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {[
              { to: '/Library',  label: 'Library',  emoji: '📚', desc: 'Browse all items' },
              { to: '/Events',   label: 'Events',   emoji: '📅', desc: 'Upcoming events' },
              { to: '/Memorial', label: 'Memorial', emoji: '🪦', desc: 'Pay your respects' },
              { to: '/News',     label: 'News',     emoji: '📰', desc: 'Latest updates' },
              { to: '/Beta',     label: 'Beta',     emoji: '🧪', desc: 'Leave feedback' },
              { to: '/Info',     label: 'Info',     emoji: 'ℹ️',  desc: 'About GACX' },
            ].map(({ to, label, emoji, desc }) => (
              <Link
                key={to}
                to={to}
                className="card-hover flex items-center gap-3 rounded-lg border border-[#2a2a2a] bg-[#141414] px-4 py-3 transition-colors hover:bg-[#1a1a1a]"
              >
                <span className="text-xl">{emoji}</span>
                <div>
                  <div className="text-sm font-medium text-white">{label}</div>
                  <div className="text-xs text-gray-500">{desc}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

import { Link } from 'react-router-dom'
import { getItemOfTheDay, typeConfig, DEFAULT_TYPE_STYLE } from '../data/library'

const quickLinks = [
  { to: '/Library',     label: 'Library',     desc: 'Browse everything' },
  { to: '/Events',      label: 'Events',      desc: 'Upcoming events' },
  { to: '/News',        label: 'News',        desc: 'Latest updates' },
  { to: '/Suggestions', label: 'Suggestions', desc: 'Share an idea' },
  { to: '/Info',        label: 'Info',        desc: 'About this site' },
]

export default function Dashboard() {
  const item = getItemOfTheDay()
  const cfg = item ? (typeConfig[item.type] || DEFAULT_TYPE_STYLE) : DEFAULT_TYPE_STYLE

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="px-8 pb-16 pt-28 text-center">
        <h1 className="mb-4 font-mono text-4xl font-bold tracking-tight text-fg md:text-5xl">
          Game Access Center<span className="ml-[0.28em] italic text-accent">NEXT</span>
        </h1>
        <p className="mx-auto mb-9 max-w-md text-[15px] text-fg2">
          Browser games, built in and ready to play.
        </p>

        <Link
          to="/Library"
          className="inline-block rounded border border-accent/40 bg-accent/10 px-6 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent transition-colors duration-100 hover:bg-accent/20"
        >
          Browse Library
        </Link>
      </section>

      {/* Item of the Day */}
      {item && (
        <section className="mx-auto max-w-2xl px-8 pb-14 text-center">
          <div className="mb-3 flex items-baseline justify-center gap-2.5">
            <span className="section-label">{item.type} of the Day</span>
            <span className="font-mono text-[10px] tracking-wider text-fg2">· CHANGES DAILY</span>
          </div>

          <div className="rounded-xl border border-line bg-s1 p-7">
            <span
              className={`inline-block rounded border px-2 py-0.5 font-mono text-[10px] font-medium tracking-[0.14em] ${cfg.text} ${cfg.bg} ${cfg.border}`}
            >
              {cfg.tag}
            </span>

            <h2 className="mt-3 font-mono text-xl font-semibold text-fg">{item.title}</h2>
            <p className="mt-1.5 text-sm text-fg2">{item.description}</p>

            <div className="mt-6 flex items-center justify-center gap-5">
              {item.internal ? (
                <Link
                  to={item.url}
                  className="rounded bg-accent px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-s0 transition-colors duration-100 hover:bg-accent/85"
                >
                  Play Now
                </Link>
              ) : (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded bg-accent px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-s0 transition-colors duration-100 hover:bg-accent/85"
                >
                  Visit Site
                </a>
              )}
              <Link
                to="/Library"
                className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg2 transition-colors duration-100 hover:text-fg"
              >
                See all
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Quick access. Flex-wrap rather than a grid so a short final row
          stays centred instead of hanging off to the left. */}
      <section className="mx-auto max-w-2xl px-8 pb-20 text-center">
        <div className="mb-3">
          <span className="section-label">Quick Access</span>
        </div>

        <div className="flex flex-wrap justify-center gap-2.5">
          {quickLinks.map(({ to, label, desc }) => (
            <Link
              key={to}
              to={to}
              className="card-hover w-48 rounded-lg border border-line bg-s1 px-4 py-3.5"
            >
              <div className="font-mono text-[13px] font-medium text-fg">{label}</div>
              <div className="mt-0.5 text-xs text-fg2">{desc}</div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}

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
    <div className="w-full">
      {/* Hero */}
      <section className="px-8 pb-12 text-center">
        <h1 className="mb-5 font-mono text-5xl font-bold tracking-tight text-fg md:text-7xl">
          Game Access Center<span className="ml-[0.28em] italic text-accent">NEXT</span>
        </h1>
        <p className="mx-auto mb-10 max-w-xl text-xl text-fg2">
          Browser games, built in and ready to play.
        </p>

        <Link
          to="/Library"
          className="inline-block rounded-lg border border-accent/40 bg-accent/10 px-9 py-4 font-mono text-base font-medium uppercase tracking-[0.14em] text-accent transition-colors duration-100 hover:bg-accent/20"
        >
          Browse Library
        </Link>
      </section>

      {/* Item of the Day */}
      {item && (
        <section className="mx-auto max-w-4xl px-8 pb-12 text-center">
          <div className="mb-4 flex items-baseline justify-center gap-3">
            <span className="section-label">{item.type} of the Day</span>
            <span className="font-mono text-xs tracking-wider text-fg2">· CHANGES DAILY</span>
          </div>

          <div className="rounded-2xl border border-line bg-s1 p-10">
            <span
              className={`inline-block rounded border px-3 py-1 font-mono text-xs font-medium tracking-[0.14em] ${cfg.text} ${cfg.bg} ${cfg.border}`}
            >
              {cfg.tag}
            </span>

            <h2 className="mt-4 font-mono text-3xl font-semibold text-fg">{item.title}</h2>
            <p className="mt-2.5 text-lg text-fg2">{item.description}</p>

            <div className="mt-8 flex items-center justify-center gap-7">
              {item.internal ? (
                <Link
                  to={item.url}
                  className="rounded-lg bg-accent px-7 py-3.5 font-mono text-sm font-semibold uppercase tracking-[0.14em] text-s0 transition-colors duration-100 hover:bg-accent/85"
                >
                  Play Now
                </Link>
              ) : (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-accent px-7 py-3.5 font-mono text-sm font-semibold uppercase tracking-[0.14em] text-s0 transition-colors duration-100 hover:bg-accent/85"
                >
                  Visit Site
                </a>
              )}
              <Link
                to="/Library"
                className="font-mono text-sm uppercase tracking-[0.14em] text-fg2 transition-colors duration-100 hover:text-fg"
              >
                See all
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Quick access. Flex-wrap rather than a grid so a short final row
          stays centred instead of hanging off to the left. */}
      <section className="mx-auto max-w-7xl px-8 text-center">
        <div className="mb-4">
          <span className="section-label">Quick Access</span>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {quickLinks.map(({ to, label, desc }) => (
            <Link
              key={to}
              to={to}
              className="card-hover w-56 rounded-xl border border-line bg-s1 px-5 py-5"
            >
              <div className="font-mono text-lg font-medium text-fg">{label}</div>
              <div className="mt-1 text-sm text-fg2">{desc}</div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}

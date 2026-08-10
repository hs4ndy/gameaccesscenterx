import { libraryItems } from '../data/library'

export default function Info() {
  const count = libraryItems.length

  const facts = [
    { label: 'Library', value: `${count} ${count === 1 ? 'item' : 'items'}` },
    { label: 'Featured', value: 'Rotates daily' },
    { label: 'Built-in games', value: 'Play in-app' },
  ]

  return (
    <div className="min-h-screen px-8 py-12">
      <div className="mx-auto max-w-2xl">
        <h1 className="font-mono text-3xl font-bold text-fg">Info</h1>
        <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-fg2">
          About this site
        </p>

        <div className="mt-10 rounded-xl border border-line bg-s1 p-8">
          <span className="section-label">About</span>

          <div className="mt-4 space-y-4 text-sm leading-relaxed text-fg2">
            <p>
              <span className="font-mono font-medium text-fg">Game Access Center Next</span> is a
              hub for browser games you can play straight from this page, with no downloads
              and no installs.
            </p>
            <p>
              Browse the library, filter by type, or search for something specific. The home page
              features one pick that rotates automatically every 24 hours.
            </p>
            <p>
              Built to be fast and stay out of the way, with a clean interface for school gaming.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {facts.map(({ label, value }) => (
              <div key={label} className="rounded-lg border border-line bg-s0 px-4 py-3.5">
                <div className="section-label">{label}</div>
                <div className="mt-1.5 font-mono text-[13px] font-medium text-fg">{value}</div>
              </div>
            ))}
          </div>

          <div className="mt-8 border-t border-line pt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-fg2">
            Version 1.0 · Updated{' '}
            {new Date().toLocaleDateString('en-US', { month: 'numeric', day: 'numeric', year: 'numeric' })}
          </div>
        </div>
      </div>
    </div>
  )
}

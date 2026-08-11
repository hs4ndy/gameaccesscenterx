export default function Info() {
  return (
    <div className="w-full px-10 py-12">
      <div className="mx-auto max-w-4xl">
        <h1 className="font-mono text-5xl font-bold text-fg">Info</h1>
        <p className="mt-2.5 font-mono text-sm uppercase tracking-[0.14em] text-fg2">
          About this site
        </p>

        <div className="mt-12 rounded-2xl border border-line bg-s1 p-12">
          <span className="section-label">About</span>

          <div className="mt-6 space-y-6 text-lg leading-relaxed text-fg2">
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

          <div className="mt-10 border-t border-line pt-6 font-mono text-xs uppercase tracking-[0.14em] text-fg2">
            Version 1.0 · Updated{' '}
            {new Date().toLocaleDateString('en-US', { month: 'numeric', day: 'numeric', year: 'numeric' })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Events() {
  return (
    <div className="min-h-screen px-8 py-12">
      <div className="mx-auto max-w-2xl">
        <h1 className="font-mono text-3xl font-bold text-fg">Events</h1>
        <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-fg2">
          Tournaments &amp; activities
        </p>

        {/* Empty, and saying so plainly — not a spinner, not an error. */}
        <div className="mt-10 rounded-xl border border-line bg-s1 px-8 py-14 text-center">
          <p className="font-mono text-sm text-fg">No events scheduled</p>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-fg2">
            This page is working — nothing is on the calendar right now. Tournaments and
            activities will show up here once they&apos;re planned.
          </p>
        </div>
      </div>
    </div>
  )
}

export default function Events() {
  return (
    <div className="w-full px-10 py-12">
      <div className="mx-auto max-w-4xl">
        <h1 className="font-mono text-5xl font-bold text-fg">Events</h1>
        <p className="mt-2.5 font-mono text-sm uppercase tracking-[0.14em] text-fg2">
          Tournaments &amp; activities
        </p>

        {/* Empty, and saying so plainly. Not a spinner, not an error. */}
        <div className="mt-12 rounded-2xl border border-line bg-s1 px-10 py-20 text-center">
          <p className="font-mono text-2xl text-fg">No events scheduled</p>
          <p className="mx-auto mt-4 max-w-lg text-lg leading-relaxed text-fg2">
            This page is working. Nothing is on the calendar right now. Tournaments and
            activities will show up here once they&apos;re planned.
          </p>
        </div>
      </div>
    </div>
  )
}

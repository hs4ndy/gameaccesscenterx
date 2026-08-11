import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { libraryItems, typeConfig, DEFAULT_TYPE_STYLE } from '../data/library'

export default function Library() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All')

  // Only offer filters for types that actually have items right now
  const filterOptions = useMemo(
    () => ['All', ...Object.keys(typeConfig).filter(t => libraryItems.some(i => i.type === t))],
    []
  )

  const filtered = useMemo(() => {
    return libraryItems.filter(item => {
      const matchesType = filter === 'All' || item.type === filter
      const matchesQuery =
        !query ||
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase())
      return matchesType && matchesQuery
    })
  }, [query, filter])

  const isFiltering = Boolean(query) || filter !== 'All'

  return (
    <div className="w-full px-10 py-12">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-mono text-5xl font-bold text-fg">Library</h1>
        <p className="mt-2.5 font-mono text-sm uppercase tracking-[0.14em] text-fg2">
          {libraryItems.length} {libraryItems.length === 1 ? 'item' : 'items'} available
        </p>

        {/* Search + filters */}
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <input
            type="text"
            placeholder="Search the library…"
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="flex-1 rounded-xl border border-line bg-s1 px-6 py-4 text-lg text-fg placeholder-fg3 outline-none transition-colors duration-100 focus:border-accent/40"
          />
          <div className="flex flex-wrap gap-2">
            {filterOptions.map(opt => (
              <button
                key={opt}
                onClick={() => setFilter(opt)}
                className={`rounded-xl border px-5 py-3.5 font-mono text-sm font-medium uppercase tracking-[0.14em] transition-colors duration-100 ${
                  filter === opt
                    ? 'border-accent/40 bg-accent/10 text-accent'
                    : 'border-line bg-s1 text-fg2 hover:text-fg'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        {isFiltering && (
          <p className="mt-5 font-mono text-xs uppercase tracking-[0.14em] text-fg2">
            Showing {filtered.length} of {libraryItems.length}
            {filter !== 'All' && ` · ${filter}`}
          </p>
        )}

        {/* Results */}
        {filtered.length === 0 ? (
          <div className="mt-16 border-t border-line pt-16 text-center">
            <p className="font-mono text-xl text-fg">
              {query ? `Nothing matches “${query}”` : `No ${filter} items yet`}
            </p>
            <p className="mx-auto mt-3 max-w-md text-base text-fg2">
              {query
                ? 'The library is small right now, so most searches come up empty. Try clearing the filters.'
                : 'Nothing has been added to this category yet.'}
            </p>
            <button
              onClick={() => { setQuery(''); setFilter('All') }}
              className="mt-7 rounded-xl border border-line bg-s1 px-6 py-3.5 font-mono text-sm uppercase tracking-[0.14em] text-fg2 transition-colors duration-100 hover:text-fg"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map(item => (
              <LibraryCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function LibraryCard({ item }) {
  const cfg = typeConfig[item.type] || DEFAULT_TYPE_STYLE

  return (
    <div className="card-hover flex flex-col rounded-2xl border border-line bg-s1 p-7">
      <span
        className={`self-start rounded border px-3 py-1 font-mono text-xs font-medium tracking-[0.14em] ${cfg.text} ${cfg.bg} ${cfg.border}`}
      >
        {cfg.tag}
      </span>

      <h3 className="mt-4 font-mono text-xl font-semibold leading-snug text-fg">
        {item.title}
      </h3>
      <p className="mt-2.5 flex-1 text-base leading-relaxed text-fg2">{item.description}</p>

      {item.internal ? (
        <Link
          to={item.url}
          className="mt-7 self-start rounded-lg bg-accent px-6 py-2.5 font-mono text-sm font-semibold uppercase tracking-[0.14em] text-s0 transition-colors duration-100 hover:bg-accent/85"
        >
          Play
        </Link>
      ) : (
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 self-start rounded-lg border border-line2 px-6 py-2.5 font-mono text-sm font-semibold uppercase tracking-[0.14em] text-fg transition-colors duration-100 hover:border-accent/40 hover:text-accent"
        >
          Visit
        </a>
      )}
    </div>
  )
}

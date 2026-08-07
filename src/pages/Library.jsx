import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Search, ExternalLink, Play, SlidersHorizontal } from 'lucide-react'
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

  return (
    <div className="min-h-screen px-8 py-10">
      {/* Header */}
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-1 text-4xl font-extrabold text-green-400 glow-text">Library</h1>
        <p className="mb-6 text-sm text-gray-500">
          {libraryItems.length} {libraryItems.length === 1 ? 'item' : 'items'} available
        </p>

        {/* Search + Filter */}
        <div className="mb-8 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              placeholder="Search for items..."
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="w-full rounded-lg border border-[#2a2a2a] bg-[#141414] py-2.5 pl-9 pr-4 text-sm text-white placeholder-gray-500 outline-none transition focus:border-green-500/60 focus:ring-1 focus:ring-green-500/30"
            />
          </div>
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={14} className="text-gray-500 shrink-0" />
            <div className="flex gap-1.5 flex-wrap">
              {filterOptions.map(opt => (
                <button
                  key={opt}
                  onClick={() => setFilter(opt)}
                  className={`rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                    filter === opt
                      ? 'bg-green-500 text-black'
                      : 'border border-[#2a2a2a] bg-[#141414] text-gray-400 hover:text-white hover:border-green-500/40'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results count */}
        {query || filter !== 'All' ? (
          <p className="mb-4 text-xs text-gray-500">
            Showing {filtered.length} of {libraryItems.length} items
            {filter !== 'All' && <span className="ml-1">· Filtered by <span className="text-green-400">{filter}</span></span>}
          </p>
        ) : null}

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="mb-3 text-4xl">🔍</div>
            <div className="text-lg font-semibold text-white">No results found</div>
            <div className="mt-1 text-sm text-gray-500">Try a different search or filter</div>
            <button
              onClick={() => { setQuery(''); setFilter('All') }}
              className="mt-4 rounded-lg border border-[#2a2a2a] px-4 py-2 text-sm text-gray-400 hover:text-white transition-colors"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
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
    <div className={`card-hover flex flex-col rounded-xl border border-[#2a2a2a] bg-[#141414] overflow-hidden`}>
      {/* Thumbnail / icon area */}
      <div className={`flex h-32 items-center justify-center text-5xl ${cfg.bg}`}>
        {cfg.emoji}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-1">
          <h3 className="text-sm font-semibold text-white leading-tight">{item.title}</h3>
        </div>
        <p className="mb-3 text-xs text-gray-500 flex-1 leading-relaxed">{item.description}</p>

        <div className="flex items-center justify-between">
          <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${cfg.color} ${cfg.bg}`}>
            {item.type}
          </span>

          {item.internal ? (
            <Link
              to={item.url}
              className="inline-flex items-center gap-1.5 rounded-lg bg-green-500 px-3 py-1.5 text-xs font-semibold text-black hover:bg-green-400 transition-colors"
            >
              <Play size={11} />
              Play
            </Link>
          ) : (
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-green-500 px-3 py-1.5 text-xs font-semibold text-black hover:bg-green-400 transition-colors"
            >
              <ExternalLink size={11} />
              Visit
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

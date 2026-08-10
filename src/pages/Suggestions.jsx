import { useState } from 'react'

const STORAGE_KEY = 'gacn_suggestions'
const LEGACY_STORAGE_KEY = 'gacx_suggestions' // pre-rename key
const DEFAULT_SUGGESTIONS = [
  { id: 1, message: 'Add an event!', date: '2/21/2026' },
]

function loadSuggestions() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) return JSON.parse(stored)

    // One-time carry-over so suggestions saved under the old name survive the rename
    const legacy = localStorage.getItem(LEGACY_STORAGE_KEY)
    if (legacy) {
      localStorage.setItem(STORAGE_KEY, legacy)
      localStorage.removeItem(LEGACY_STORAGE_KEY)
      return JSON.parse(legacy)
    }

    return DEFAULT_SUGGESTIONS
  } catch {
    return DEFAULT_SUGGESTIONS
  }
}

function saveSuggestions(suggestions) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(suggestions))
  } catch {
    // storage unavailable (private mode, quota) — the list still works in-session
  }
}

export default function Suggestions() {
  const [suggestions, setSuggestions] = useState(loadSuggestions)
  const [input, setInput] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = e => {
    e.preventDefault()
    if (!input.trim()) return
    const newSuggestion = {
      id: Date.now(),
      message: input.trim(),
      date: new Date().toLocaleDateString('en-US', { month: 'numeric', day: 'numeric', year: 'numeric' }),
    }
    const updated = [newSuggestion, ...suggestions]
    setSuggestions(updated)
    saveSuggestions(updated)
    setInput('')
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <div className="min-h-screen px-8 py-12">
      <div className="mx-auto max-w-2xl">
        <h1 className="font-mono text-3xl font-bold text-fg">Suggestions</h1>
        <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-fg2">
          Request a game · Report a problem
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-10 rounded-xl border border-line bg-s1 p-6">
          <span className="section-label">New suggestion</span>

          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Want a game added, or spotted something broken? Say so here…"
            rows={4}
            className="mt-4 w-full resize-none rounded-lg border border-line bg-s0 px-4 py-3 text-sm text-fg placeholder-fg3 outline-none transition-colors duration-100 focus:border-accent/40"
          />

          <div className="mt-3 flex items-center gap-4">
            <button
              type="submit"
              disabled={!input.trim()}
              className="rounded bg-accent px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-s0 transition-colors duration-100 hover:bg-accent/85 disabled:cursor-not-allowed disabled:opacity-30"
            >
              Submit
            </button>
            {submitted && (
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                Saved
              </span>
            )}
          </div>
        </form>

        {/* List */}
        <div className="mt-10">
          <div className="mb-3 flex items-baseline justify-between">
            <span className="section-label">All suggestions</span>
            <span className="font-mono text-[10px] tracking-wider text-fg2">
              {suggestions.length}
            </span>
          </div>

          {suggestions.length === 0 ? (
            <div className="rounded-xl border border-line bg-s1 px-8 py-12 text-center">
              <p className="font-mono text-sm text-fg">No suggestions yet</p>
              <p className="mx-auto mt-2 max-w-sm text-sm text-fg2">
                Be the first — anything you submit shows up here.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {suggestions.map(s => (
                <div key={s.id} className="rounded-lg border border-line bg-s1 px-4 py-3.5">
                  <p className="text-sm leading-relaxed text-fg">{s.message}</p>
                  <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-fg2">
                    {s.date}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        <p className="mt-6 text-xs leading-relaxed text-fg2">
          Suggestions are saved in this browser only — they aren&apos;t sent anywhere, and won&apos;t
          appear for anyone else.
        </p>
      </div>
    </div>
  )
}

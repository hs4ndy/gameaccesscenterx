import { useState } from 'react'
import { MessageSquare, FlaskConical, Send } from 'lucide-react'

const STORAGE_KEY = 'gacx_suggestions'
const DEFAULT_SUGGESTIONS = [
  { id: 1, message: 'Add an event!', date: '2/21/2026' },
]

function loadSuggestions() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : DEFAULT_SUGGESTIONS
  } catch {
    return DEFAULT_SUGGESTIONS
  }
}

function saveSuggestions(suggestions) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(suggestions))
  } catch {}
}

export default function Beta() {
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
    <div className="min-h-screen px-8 py-10">
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-6 text-4xl font-extrabold text-green-400 glow-text">Beta</h1>

        {/* Welcome card */}
        <div className="mb-6 rounded-xl border border-[#2a2a2a] bg-[#141414] p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-500/15">
              <FlaskConical size={18} className="text-green-400" />
            </div>
            <h2 className="text-lg font-semibold text-white">Hello, Tester!</h2>
          </div>
          <p className="text-sm text-gray-300 mb-2">
            Welcome to Game Access Center X! This website is your central hub for discovering
            and accessing a list of browser games and game websites.
          </p>
          <p className="text-sm text-gray-400">
            🎉 Congrats — you're one of the first people to try this site! Do not share it!!!
            If you have any suggestions, leave them below.
          </p>
        </div>

        {/* Suggestions form */}
        <div className="rounded-xl border border-[#2a2a2a] bg-[#141414] p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-500/15">
              <MessageSquare size={18} className="text-green-400" />
            </div>
            <h2 className="text-lg font-semibold text-white">Suggestions</h2>
          </div>

          <form onSubmit={handleSubmit} className="mb-6">
            <textarea
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Share your suggestions here..."
              rows={4}
              className="w-full rounded-lg border border-[#2a2a2a] bg-[#0f0f0f] px-4 py-3 text-sm text-white placeholder-gray-600 outline-none resize-none transition focus:border-green-500/60 focus:ring-1 focus:ring-green-500/30"
            />
            {submitted && (
              <p className="mt-2 text-xs text-green-400">✓ Suggestion submitted, thanks!</p>
            )}
            <button
              type="submit"
              disabled={!input.trim()}
              className="mt-3 inline-flex items-center gap-2 rounded-lg bg-green-500 px-4 py-2 text-sm font-semibold text-black hover:bg-green-400 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <Send size={14} />
              Submit Suggestion
            </button>
          </form>

          {/* Suggestion list */}
          <div>
            <h3 className="mb-3 text-sm font-semibold text-gray-400">
              All Suggestions ({suggestions.length})
            </h3>
            <div className="space-y-2">
              {suggestions.map(s => (
                <div key={s.id} className="rounded-lg border border-[#2a2a2a] bg-[#0f0f0f] px-4 py-3">
                  <p className="text-sm text-white">{s.message}</p>
                  <p className="mt-1 text-xs text-gray-600">{s.date}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

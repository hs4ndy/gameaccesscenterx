import { useState } from 'react'

const STORAGE_KEY = 'gacn_suggestions'

// Submissions are no longer listed on the page. They're still buffered in this
// browser so nothing typed is thrown away, but note there is no server here:
// nothing is transmitted anywhere. Wiring up real delivery (a form endpoint or
// a serverless function) is what would actually get these off the device.
function bufferSuggestion(entry) {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    const list = stored ? JSON.parse(stored) : []
    localStorage.setItem(STORAGE_KEY, JSON.stringify([entry, ...list]))
  } catch {
    // storage unavailable (private mode, quota); submitting still works
  }
}

export default function Suggestions() {
  const [input, setInput] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = e => {
    e.preventDefault()
    if (!input.trim()) return
    bufferSuggestion({
      id: Date.now(),
      message: input.trim(),
      date: new Date().toLocaleDateString('en-US', { month: 'numeric', day: 'numeric', year: 'numeric' }),
    })
    setInput('')
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <div className="min-h-screen px-8 py-12">
      <div className="mx-auto max-w-2xl">
        <h1 className="font-mono text-3xl font-bold text-fg">Suggestions</h1>
        <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-fg2">
          Request a game · Report a problem
        </p>

        <form onSubmit={handleSubmit} className="mt-10 rounded-xl border border-line bg-s1 p-6">
          <span className="section-label">New suggestion</span>

          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Want a game added, or spotted something broken? Say so here…"
            rows={5}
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
                Thanks for the suggestion
              </span>
            )}
          </div>
        </form>

        <p className="mt-5 text-xs leading-relaxed text-fg2">
          Suggestions aren&apos;t posted publicly on the site.
        </p>
      </div>
    </div>
  )
}

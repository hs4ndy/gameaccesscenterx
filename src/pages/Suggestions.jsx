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
    <div className="w-full px-10 py-12">
      <div className="mx-auto max-w-4xl">
        <h1 className="font-mono text-5xl font-bold text-fg">Suggestions</h1>
        <p className="mt-2.5 font-mono text-sm uppercase tracking-[0.14em] text-fg2">
          Request a game · Report a problem
        </p>

        <form onSubmit={handleSubmit} className="mt-12 rounded-2xl border border-line bg-s1 p-10">
          <span className="section-label">New suggestion</span>

          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Want a game added, or spotted something broken? Say so here…"
            rows={6}
            className="mt-5 w-full resize-none rounded-xl border border-line bg-s0 px-6 py-5 text-lg text-fg placeholder-fg3 outline-none transition-colors duration-100 focus:border-accent/40"
          />

          <div className="mt-5 flex items-center gap-5">
            <button
              type="submit"
              disabled={!input.trim()}
              className="rounded-lg bg-accent px-7 py-3.5 font-mono text-sm font-semibold uppercase tracking-[0.14em] text-s0 transition-colors duration-100 hover:bg-accent/85 disabled:cursor-not-allowed disabled:opacity-30"
            >
              Submit
            </button>
            {submitted && (
              <span className="font-mono text-sm uppercase tracking-[0.14em] text-accent">
                Thanks for the suggestion
              </span>
            )}
          </div>
        </form>

        <p className="mt-6 text-base leading-relaxed text-fg2">
          Suggestions aren&apos;t posted publicly on the site.
        </p>
      </div>
    </div>
  )
}

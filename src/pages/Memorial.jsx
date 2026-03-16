import { useState, useEffect, useRef } from 'react'

// Simulated persistent count — starts at a base number, goes up when you pay respects
const BASE_COUNT = 0

export default function Memorial() {
  const [hasPaid, setHasPaid] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)
  const btnRef = useRef(null)

  const handlePressF = () => {
    if (hasPaid || isAnimating) return
    setIsAnimating(true)
    btnRef.current?.classList.add('btn-press')
    setTimeout(() => {
      setIsAnimating(false)
      setHasPaid(true)
      btnRef.current?.classList.remove('btn-press')
    }, 300)
  }

  // F key listener — only works if not already paid
  useEffect(() => {
    const handler = e => {
      if ((e.key === 'f' || e.key === 'F') && !hasPaid) handlePressF()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [hasPaid])

  const totalCount = BASE_COUNT + (hasPaid ? 1 : 0)

  return (
    <div className="min-h-screen px-8 py-10">
      <div className="mx-auto max-w-lg text-center">
        <h1 className="mb-2 text-4xl font-extrabold text-white">Memorial</h1>
        <p className="mb-10 text-sm text-gray-500">In loving memory of the OG Game Access Center 2023–2025</p>

        <div className="rounded-xl border border-[#2a2a2a] bg-[#141414] p-8">
          {/* Tombstone */}
          <div className="float mb-6 text-7xl select-none">🪦</div>
          <p className="mb-1 text-lg font-bold text-white">R.I.P</p>
          <p className="mb-1 text-sm text-gray-400">Game Access Center</p>
          <p className="mb-8 text-xs text-gray-600">2023 – 2025</p>

          {/* F button */}
          <button
            ref={btnRef}
            onClick={handlePressF}
            disabled={hasPaid}
            className={`w-full rounded-lg border py-3 text-sm font-semibold transition ${
              hasPaid
                ? 'border-green-500/30 bg-green-500/10 text-green-400 cursor-default'
                : 'border-[#3a3a3a] bg-[#1e1e1e] text-white hover:bg-[#2a2a2a] hover:border-green-500/40 active:scale-95'
            }`}
          >
            {hasPaid ? '✓ You have paid your respects' : 'Press F to Pay Respects'}
          </button>
          {!hasPaid && (
            <p className="mt-2 text-xs text-gray-600">Click the button or press 'F' on your keyboard</p>
          )}

          <div className="mt-4 rounded-lg bg-green-500/10 border border-green-500/20 px-4 py-2">
            <p className="text-sm text-green-400 font-medium">
              {totalCount} {totalCount === 1 ? 'person has' : 'people have'} paid their respects 🌸
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

import { Info as InfoIcon, Gamepad2, BookOpen, Star } from 'lucide-react'
import { libraryItems } from '../data/library'

export default function Info() {
  const count = libraryItems.length

  return (
    <div className="min-h-screen px-8 py-10">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-6 text-4xl font-extrabold text-green-400 glow-text">Information</h1>

        <div className="rounded-xl border border-[#2a2a2a] bg-[#141414] p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-500/15">
              <InfoIcon size={18} className="text-green-400" />
            </div>
            <h2 className="text-lg font-semibold text-white">About</h2>
          </div>

          <div className="space-y-4 text-sm text-gray-300 leading-relaxed">
            <p>
              Welcome to <span className="text-green-400 font-semibold">Game Access Center X</span>!
              This website is your central hub for discovering and accessing a curated list of
              browser games and game websites.
            </p>
            <p>
              Our library is constantly growing. You can browse all available items, filter them
              by type, and search for specific titles. The homepage also features a{' '}
              <span className="text-white font-medium">"Game/Website of the Day"</span> that
              changes automatically every 24 hours.
            </p>
            <p>
              This project was built to showcase a clean, modern, and satisfying user interface
              for school gaming.
            </p>
          </div>

          {/* Feature highlights */}
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              { Icon: BookOpen, label: 'Curated Library', desc: `${count} ${count === 1 ? 'item' : 'items'} available` },
              { Icon: Star, label: 'Item of the Day', desc: 'Changes every 24h' },
              { Icon: Gamepad2, label: 'Built-in Games', desc: 'Play directly in-app' },
            ].map(({ Icon, label, desc }) => (
              <div key={label} className="rounded-lg border border-[#2a2a2a] bg-[#0f0f0f] p-4 text-center">
                <div className="mb-2 flex justify-center">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-500/15">
                    <Icon size={15} className="text-green-400" />
                  </div>
                </div>
                <div className="text-sm font-semibold text-white">{label}</div>
                <div className="mt-0.5 text-xs text-gray-500">{desc}</div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-6 border-t border-[#2a2a2a] text-xs text-gray-600">
            Version 0.0.7 · Last Updated {new Date().toLocaleDateString('en-US', { month: 'numeric', day: 'numeric', year: 'numeric' })}
          </div>
        </div>
      </div>
    </div>
  )
}

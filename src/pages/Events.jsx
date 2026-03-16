import { Calendar } from 'lucide-react'

export default function Events() {
  return (
    <div className="min-h-screen px-8 py-10">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-6 text-4xl font-extrabold text-green-400 glow-text">Event Hub</h1>

        <div className="rounded-xl border border-[#2a2a2a] bg-[#141414] p-8">
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-green-500/30 bg-green-500/10">
              <Calendar size={30} className="text-green-400" />
            </div>
            <h2 className="text-xl font-bold text-white">No Active Events</h2>
            <p className="mt-2 text-sm text-gray-500">Check back soon for exciting events and activities!</p>
          </div>
        </div>
      </div>
    </div>
  )
}

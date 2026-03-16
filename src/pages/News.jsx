import { Newspaper } from 'lucide-react'

export default function News() {
  return (
    <div className="min-h-screen px-8 py-10">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-6 text-4xl font-extrabold text-green-400 glow-text">Latest News</h1>

        <div className="rounded-xl border border-[#2a2a2a] bg-[#141414] p-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-500/15">
              <Newspaper size={18} className="text-green-400" />
            </div>
            <h2 className="text-lg font-semibold text-white">News &amp; Updates</h2>
          </div>

          <div className="flex flex-col items-center justify-center py-10 text-center">
            <div className="mb-3 text-4xl">📭</div>
            <p className="text-gray-400 font-medium">No news right now!</p>
            <p className="mt-1 text-sm text-gray-600">Check back soon for updates.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

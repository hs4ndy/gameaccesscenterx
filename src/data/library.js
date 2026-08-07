// ─────────────────────────────────────────────────────────────────────────────
// THE LIBRARY — this is the only file you need to edit to add/remove items.
//
// To add an item, copy the block below and change the values:
//
//   {
//     id: '2',                          // must be unique
//     title: 'My Cool Game',
//     type: 'Game',                     // 'Game' | 'Game Website' | 'Proxys'
//     url: '/MyCoolGame',               // internal route, or a full https:// link
//     description: 'What it is',
//     internal: true,                   // true  = page inside this site  -> "Play"
//                                       // false = external link          -> "Visit"
//   },
//
// Filters on the Library page and the count on the Info page are generated from
// this array, so they update on their own — no other file needs touching.
//
// Adding a NEW built-in game (internal: true) also needs a page component and a
// route: create src/pages/MyCoolGame.jsx, then add it to src/App.jsx the same
// way TicTacToe is added there.
// ─────────────────────────────────────────────────────────────────────────────

export const libraryItems = [
  {
    id: '1',
    title: 'Tic Tac Toe (2 player)',
    type: 'Game',
    url: '/TicTacToe',
    description: 'Classic 2 player strategy game',
    rating: 4.5,
    is_featured: false,
    tags: [],
    internal: true,
  },
]

// Date-based deterministic "Item of the Day" — same item all day, changes at midnight
export function getItemOfTheDay() {
  if (libraryItems.length === 0) return null
  const today = new Date().toDateString()
  const seed = today.split('').reduce((a, b) => {
    a = ((a << 5) - a) + b.charCodeAt(0)
    return a & a
  }, 0)
  const index = Math.abs(seed) % libraryItems.length
  return libraryItems[index]
}

// Styling per item type. Keep all three so categories still work when you add
// items back — the Library filter bar only shows the ones actually in use.
export const typeConfig = {
  Game: { emoji: '🎮', color: 'text-purple-400', bg: 'bg-purple-900/30', border: 'border-purple-700/50' },
  'Game Website': { emoji: '🌐', color: 'text-blue-400', bg: 'bg-blue-900/30', border: 'border-blue-700/50' },
  Proxys: { emoji: '🔗', color: 'text-green-400', bg: 'bg-green-900/30', border: 'border-green-700/50' },
}

export const DEFAULT_TYPE_STYLE = typeConfig.Game

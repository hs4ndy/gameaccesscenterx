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

// Colour is the data encoding — one hue per type, used as a family:
// 10% background / 40% border / full-strength text. A reader learns the hue once.
// Keep all three so categories still work when you add items back; the Library
// filter bar only shows the ones actually in use.
export const typeConfig = {
  Game: {
    tag: 'GAME',
    text: 'text-accent',
    bg: 'bg-accent/10',
    border: 'border-accent/40',
  },
  'Game Website': {
    tag: 'SITE',
    text: 'text-blue',
    bg: 'bg-blue/10',
    border: 'border-blue/40',
  },
  Proxys: {
    tag: 'PROXY',
    text: 'text-purple',
    bg: 'bg-purple/10',
    border: 'border-purple/40',
  },
}

export const DEFAULT_TYPE_STYLE = typeConfig.Game

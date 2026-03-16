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
  {
    id: '2',
    title: 'Google Doodles',
    type: 'Game Website',
    url: 'https://doodles.google/search/?form_tags=interactive%20game',
    description: 'Archives of old google doodle games',
    rating: 3.0,
    is_featured: true,
    tags: [],
    internal: false,
  },
  {
    id: '3',
    title: 'Rabbid Games',
    type: 'Game Website',
    url: 'https://sites.google.com/k12.friscoisd.org/metro-man-is-so-sigma/games?authuser=1',
    description: 'Many many games',
    rating: null,
    is_featured: false,
    tags: [],
    internal: false,
  },
  {
    id: '4',
    title: 'Hype Study',
    type: 'Proxys',
    url: 'https://world1.acmys.cl/',
    description: 'The best proxy out there right now',
    rating: null,
    is_featured: false,
    tags: [],
    internal: false,
  },
  {
    id: '5',
    title: 'ShadowV3',
    type: 'Proxys',
    url: 'https://freshgrammar.cmstarhely.hu/',
    description: '2nd Proxy',
    rating: null,
    is_featured: false,
    tags: [],
    internal: false,
  },
  {
    id: '6',
    title: 'Python Games',
    type: 'Game Website',
    url: 'https://sites.google.com/k12.friscoisd.org/pixelatedpython/games?pli=1&authuser=1',
    description: 'Pretty good site solid 6.85/10',
    rating: null,
    is_featured: false,
    tags: [],
    internal: false,
  },
  {
    id: '7',
    title: 'Study3',
    type: 'Game Website',
    url: 'https://sites.google.com/k12.friscoisd.org/studythembooksboizitsback/studying-games?pli=1&authuser=1',
    description: 'Lowk mid but its games so i added it',
    rating: null,
    is_featured: false,
    tags: [],
    internal: false,
  },
]

// Date-based deterministic "Item of the Day" — same item all day, changes at midnight
export function getItemOfTheDay() {
  const today = new Date().toDateString()
  const seed = today.split('').reduce((a, b) => {
    a = ((a << 5) - a) + b.charCodeAt(0)
    return a & a
  }, 0)
  const index = Math.abs(seed) % libraryItems.length
  return libraryItems[index]
}

export const typeConfig = {
  Game: { emoji: '🎮', color: 'text-purple-400', bg: 'bg-purple-900/30', border: 'border-purple-700/50' },
  'Game Website': { emoji: '🌐', color: 'text-blue-400', bg: 'bg-blue-900/30', border: 'border-blue-700/50' },
  Proxys: { emoji: '🔗', color: 'text-green-400', bg: 'bg-green-900/30', border: 'border-green-700/50' },
}

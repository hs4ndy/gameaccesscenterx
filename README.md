# Game Access Center Next

A React + Vite single-page site, styled with Tailwind, deployed on Vercel.

## Running it locally

```bash
npm install     # once
npm run dev     # dev server with hot reload -> http://localhost:5173
npm run build   # production build into dist/
npm run lint    # eslint
```

## How to edit the site

### Add or remove a library item

Everything in the Library comes from one array: **`src/data/library.js`**. Add a
block to `libraryItems`, delete one, or edit the text — that's the whole job.
The Library page's item count and filter buttons, and the Info page's count, all
read from that array, so they update on their own.

Each item looks like:

```js
{
  id: '2',                    // must be unique
  title: 'My Cool Game',
  type: 'Game',               // 'Game' | 'Game Website' | 'Proxys'
  url: '/MyCoolGame',         // internal route, or a full https:// link
  description: 'What it is',
  internal: true,             // true  = page inside this site -> "Play" button
                              // false = external link         -> "Visit" button
}
```

`type` picks the emoji and colors, defined in `typeConfig` at the bottom of the
same file. The Library filter bar only shows types that currently have items, so
unused categories stay hidden until you add something to them.

### Add a new built-in game

Three steps:

1. Create the page — `src/pages/MyCoolGame.jsx`. Copy `src/pages/TicTacToe.jsx`
   as a starting point; it's self-contained.
2. Register the route in `src/App.jsx`, next to the `/TicTacToe` route.
3. Add an entry to `libraryItems` with `internal: true` and `url: '/MyCoolGame'`.

### Other things you might want to change

| What | Where |
|---|---|
| Top nav links | `navItems` in `src/components/Layout.jsx` |
| Which pages hide the top nav | `showNav` in `src/components/Layout.jsx` |
| Site name in the hero + tagline | `src/pages/Dashboard.jsx` |
| Quick Access cards on the home page | `src/pages/Dashboard.jsx` |
| Browser tab title | `index.html` |
| About text + version number | `src/pages/Info.jsx` |
| News / Events placeholder pages | `src/pages/News.jsx`, `src/pages/Events.jsx` |

## Project structure

```
src/
  App.jsx              routes
  main.jsx             entry point
  components/
    Layout.jsx         top nav + page shell
  data/
    library.js         ← the library contents live here
  pages/
    Dashboard.jsx      home / hero / item of the day
    Library.jsx        searchable + filterable grid
    TicTacToe.jsx      built-in game
    News.jsx  Events.jsx  Info.jsx  Suggestions.jsx
```

The top nav is hidden on the home page — the Quick Access cards serve that
purpose there — and appears on every other page.

## Deploying

Pushing to the repo triggers a Vercel deploy. `npm run build` locally first to
catch errors before they hit the deploy.

## Known lint noise

`npm run lint` currently reports a few errors that predate this setup — false
positives on components destructured as `Icon` and used in JSX, plus an
intentional empty `catch {}` in `Suggestions.jsx`. They don't affect the build.
Fixing them means adjusting `eslint.config.js`.

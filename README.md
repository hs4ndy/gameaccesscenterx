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
block to `libraryItems`, delete one, or edit the text. That's the whole job.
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

`type` picks the tag label and colour, defined in `typeConfig` at the bottom of
the same file. The Library filter bar only shows types that currently have items, so
unused categories stay hidden until you add something to them.

### Add a new built-in game

Three steps:

1. Create the page, `src/pages/MyCoolGame.jsx`. Copy `src/pages/TicTacToe.jsx`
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

## Design system

Dark, typographic, technical. Pure black base, one blue accent, no icons and
no imagery. Hierarchy comes from type and colour alone.

**Everything is a token.** Colours are defined once in `tailwind.config.js` (and
mirrored as CSS variables in `src/index.css`). Use the token names, never raw
hex. That way a restyle is a one-line change instead of a find-and-replace.

| Token | Value | Use |
|---|---|---|
| `s0` | `#000000` | page background |
| `s1` | `#0d0d0d` | cards, panels |
| `s2` | `#111111` | raised / hover |
| `line` | `#1e1e1e` | default borders |
| `line2` | `#2a2a2a` | stronger borders, click targets |
| `fg` | `#f0f4f8` | primary text |
| `fg2` | `#7a8694` | secondary text, labels |
| `fg3` | `#3d4450` | **decoration only, too dim to read** |
| `accent` | `#4f8ef7` | the one brand colour |
| `purple` `amber` `red` | see config | category / state hues |

`fg3` is the trap: it looks fine in isolation and is unreadable in context. Keep
it for placeholder text and nothing else. If something looks too dim, moving it
from `fg3` to `fg2` is usually the whole fix.

**Type.** JetBrains Mono for all chrome: headings, labels, buttons, numbers.
Inter for prose paragraphs only. Numbers use `tabular-nums` so scores don't
shift the layout as they change.

**Labels.** One rule, `.section-label` in `index.css`, used for every small caps
label. Don't hand-roll per-section label styles.

**Category colour.** Each library type gets a hue applied as a family of 10%
background, 40% border, full-strength text. Defined in `typeConfig` in
`src/data/library.js`.

**Motion.** Deliberately minimal: a 160ms opacity fade on page change, 100-120ms
colour transitions on hover. No movement, no pulsing, no glow, and no `box-shadow`
or `text-shadow` anywhere. `prefers-reduced-motion` is honoured.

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

The top nav is hidden on the home page, where the Quick Access cards serve that
purpose, and appears on every other page.

## Suggestions page: no delivery yet

The Suggestions form no longer lists what people submit. Be aware of what that
means today: this is a static site with no server, so a submission is only
buffered into the submitter's own `localStorage` under `gacn_suggestions`. It is
not transmitted anywhere, and it is not readable by you.

To actually collect them you need one of:

- a hosted form endpoint (Formspree, Basin, Google Forms) posted to from
  `handleSubmit`, which needs no backend of your own; or
- a Vercel serverless function under `api/` writing to a store such as Vercel
  KV, Postgres, or a GitHub repo file via the API.

Until one of those is wired up, the page collects nothing you can read.

## Deploying

Pushing to the repo triggers a Vercel deploy. `npm run build` locally first to
catch errors before they hit the deploy.

## Lint

`npm run lint` passes clean. Keep it that way.

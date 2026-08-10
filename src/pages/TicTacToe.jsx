import { useState } from 'react'
import { Link } from 'react-router-dom'

const WINS = [
  [0,1,2],[3,4,5],[6,7,8], // rows
  [0,3,6],[1,4,7],[2,5,8], // cols
  [0,4,8],[2,4,6],          // diagonals
]

function checkWinner(board) {
  for (const [a,b,c] of WINS) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line: [a,b,c] }
    }
  }
  if (board.every(Boolean)) return { winner: 'Draw', line: [] }
  return null
}

export default function TicTacToe() {
  const [board, setBoard] = useState(Array(9).fill(null))
  const [xIsNext, setXIsNext] = useState(true)
  const [scores, setScores] = useState({ X: 0, O: 0, Draw: 0 })

  const result = checkWinner(board)

  const handleClick = i => {
    if (board[i] || result) return
    const next = board.slice()
    next[i] = xIsNext ? 'X' : 'O'
    const newResult = checkWinner(next)
    if (newResult) {
      setScores(s => ({ ...s, [newResult.winner]: s[newResult.winner] + 1 }))
    }
    setBoard(next)
    setXIsNext(v => !v)
  }

  const reset = () => {
    setBoard(Array(9).fill(null))
    setXIsNext(true)
  }

  const winLine = result?.line ?? []

  return (
    <div className="min-h-screen px-8 py-12">
      <div className="mx-auto max-w-sm">
        <Link
          to="/Library"
          className="font-mono text-[10px] uppercase tracking-[0.14em] text-fg2 transition-colors duration-100 hover:text-fg"
        >
          Back to Library
        </Link>

        <h1 className="mt-5 font-mono text-3xl font-bold text-fg">Tic Tac Toe</h1>
        <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-fg2">
          2 player · Classic strategy
        </p>

        {/* Score: mono so the digits don't shift the layout as they change */}
        <div className="mt-8 grid grid-cols-3 gap-2.5 text-center">
          {[
            { label: 'Player X', key: 'X',    color: 'text-accent' },
            { label: 'Draws',    key: 'Draw', color: 'text-fg2' },
            { label: 'Player O', key: 'O',    color: 'text-red' },
          ].map(({ label, key, color }) => (
            <div key={key} className="rounded-lg border border-line bg-s1 px-2 py-3">
              <div className={`font-mono text-2xl font-bold tabular-nums ${color}`}>
                {scores[key]}
              </div>
              <div className="section-label mt-1">{label}</div>
            </div>
          ))}
        </div>

        {/* Status */}
        <div className="mt-3 rounded-lg border border-line bg-s1 px-4 py-3 text-center font-mono text-xs uppercase tracking-[0.14em]">
          {result ? (
            result.winner === 'Draw'
              ? <span className="text-fg2">Draw</span>
              : <span className="text-accent">Player {result.winner} wins</span>
          ) : (
            <span className="text-fg2">
              Next ·{' '}
              <span className={xIsNext ? 'text-accent' : 'text-red'}>
                {xIsNext ? 'X' : 'O'}
              </span>
            </span>
          )}
        </div>

        {/* Board */}
        <div className="mt-3 grid grid-cols-3 gap-2.5">
          {board.map((cell, i) => {
            const isWinCell = winLine.includes(i)
            return (
              <button
                key={i}
                onClick={() => handleClick(i)}
                className={`flex h-24 items-center justify-center rounded-xl border font-mono text-3xl font-bold transition-colors duration-100 ${
                  isWinCell
                    ? 'border-accent/40 bg-accent/10'
                    : cell
                    ? 'cursor-default border-line2 bg-s2'
                    : 'cursor-pointer border-line2 bg-s1 hover:border-accent/40 hover:bg-s2'
                }`}
              >
                {cell && (
                  <span className={cell === 'X' ? 'text-accent' : 'text-red'}>{cell}</span>
                )}
              </button>
            )
          })}
        </div>

        <button
          onClick={reset}
          className="mt-3 w-full rounded-lg border border-line bg-s1 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-fg2 transition-colors duration-100 hover:border-accent/40 hover:text-accent"
        >
          New Game
        </button>
      </div>
    </div>
  )
}

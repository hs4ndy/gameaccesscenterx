import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, RotateCcw } from 'lucide-react'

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
    <div className="min-h-screen px-8 py-10">
      <div className="mx-auto max-w-sm">
        <div className="mb-6 flex items-center gap-3">
          <Link to="/Library" className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-white transition-colors">
            <ArrowLeft size={14} />
            Library
          </Link>
        </div>

        <h1 className="mb-1 text-4xl font-extrabold text-green-400 glow-text">Tic Tac Toe</h1>
        <p className="mb-6 text-sm text-gray-500">2 player · Classic strategy game</p>

        {/* Score board */}
        <div className="mb-6 grid grid-cols-3 gap-2 text-center">
          {[
            { label: 'Player X', key: 'X', color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20' },
            { label: 'Draws',    key: 'Draw', color: 'text-gray-400', bg: 'bg-white/5 border-white/10' },
            { label: 'Player O', key: 'O', color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/20' },
          ].map(({ label, key, color, bg }) => (
            <div key={key} className={`rounded-lg border ${bg} px-2 py-3`}>
              <div className={`text-2xl font-bold ${color}`}>{scores[key]}</div>
              <div className="text-xs text-gray-500 mt-0.5">{label}</div>
            </div>
          ))}
        </div>

        {/* Status */}
        <div className="mb-4 rounded-lg border border-[#2a2a2a] bg-[#141414] px-4 py-2.5 text-center text-sm font-medium">
          {result ? (
            result.winner === 'Draw'
              ? <span className="text-gray-400">It's a draw!</span>
              : <span className="text-green-400">🎉 Player {result.winner} wins!</span>
          ) : (
            <span>
              Next Player:{' '}
              <span className={xIsNext ? 'text-blue-400' : 'text-red-400'}>
                {xIsNext ? 'X' : 'O'}
              </span>
            </span>
          )}
        </div>

        {/* Board */}
        <div className="mb-5 grid grid-cols-3 gap-2">
          {board.map((cell, i) => {
            const isWinCell = winLine.includes(i)
            return (
              <button
                key={i}
                onClick={() => handleClick(i)}
                className={`flex h-24 items-center justify-center rounded-xl border text-4xl font-black transition-all duration-150 ${
                  isWinCell
                    ? 'border-green-500 bg-green-500/20 shadow-lg shadow-green-500/25'
                    : cell
                    ? 'border-[#2a2a2a] bg-[#1a1a1a] cursor-default'
                    : 'border-[#2a2a2a] bg-[#141414] hover:bg-[#1e1e1e] hover:border-green-500/30 cursor-pointer active:scale-95'
                }`}
              >
                {cell && (
                  <span className={cell === 'X' ? 'text-blue-400' : 'text-red-400'}>
                    {cell}
                  </span>
                )}
              </button>
            )
          })}
        </div>

        {/* New game button */}
        <button
          onClick={reset}
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#2a2a2a] bg-[#141414] py-3 text-sm font-semibold text-gray-300 transition-colors hover:bg-[#1e1e1e] hover:text-white hover:border-green-500/30"
        >
          <RotateCcw size={15} />
          New Game
        </button>
      </div>
    </div>
  )
}

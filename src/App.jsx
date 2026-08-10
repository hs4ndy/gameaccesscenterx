import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Library from './pages/Library'
import News from './pages/News'
import Events from './pages/Events'
import Info from './pages/Info'
import Suggestions from './pages/Suggestions'
import TicTacToe from './pages/TicTacToe'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Navigate to="/Dashboard" replace />} />
          <Route path="/Dashboard" element={<Dashboard />} />
          <Route path="/Library" element={<Library />} />
          <Route path="/News" element={<News />} />
          <Route path="/Events" element={<Events />} />
          <Route path="/Info" element={<Info />} />
          <Route path="/Suggestions" element={<Suggestions />} />
          {/* Old /Beta links keep working */}
          <Route path="/Beta" element={<Navigate to="/Suggestions" replace />} />
          <Route path="/TicTacToe" element={<TicTacToe />} />
          <Route path="*" element={<Navigate to="/Dashboard" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

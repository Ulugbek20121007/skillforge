import { Routes, Route } from 'react-router-dom'
import { useTheme } from './context/ThemeContext'
import Navbar from './components/Navbar'
import Snow from './components/Snow'
import Home from './pages/Home'
import Create from './pages/Create'
import Portfolio from './pages/Portfolio'

function App() {
  const { snowEnabled } = useTheme()

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 theme-transition">
      {snowEnabled && <Snow />}
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<Create />} />
        <Route path="/portfolio" element={<Portfolio />} />
      </Routes>
    </div>
  )
}

export default App

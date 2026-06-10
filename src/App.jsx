import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import About from './pages/About'
import TeamPage from './pages/TeamPage'
import Training from './pages/Training'
import Matches from './pages/Matches'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/team" element={<TeamPage />} />
        <Route path="/training" element={<Training />} />
        <Route path="/matches" element={<Matches />} />
      </Route>
    </Routes>
  )
}

export default App
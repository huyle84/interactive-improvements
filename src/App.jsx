import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom'
import { Menu, X, BookOpen, Activity, Zap, GitMerge, Heart } from 'lucide-react'
import './App.css'

// Placeholder components
import Introduction from './pages/Introduction'
import Simplex from './pages/Simplex'
import MaxFlow from './pages/MaxFlow'
import BipartiteMatching from './pages/BipartiteMatching'
import StableMarriage from './pages/StableMarriage'

function Sidebar({ isOpen, toggleSidebar }) {
  const navItems = [
    { path: '/', label: 'Giới thiệu', icon: <BookOpen size={20} /> },
    { path: '/simplex', label: 'Phương pháp Đơn hình', icon: <Activity size={20} /> },
    { path: '/max-flow', label: 'Luồng Cực Đại', icon: <Zap size={20} /> },
    { path: '/bipartite', label: 'Ghép Cặp Hai Phía', icon: <GitMerge size={20} /> },
    { path: '/stable-marriage', label: 'Hôn nhân Ổn định', icon: <Heart size={20} /> },
  ]

  return (
    <>
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h1 className="sidebar-title">
            <span style={{ fontSize: '1.5rem' }}>Iterative</span>
          </h1>
        </div>
        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              onClick={() => {
                if (window.innerWidth <= 768) toggleSidebar();
              }}
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>
      
      <button className="mobile-menu-btn" onClick={toggleSidebar}>
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
    </>
  )
}

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  return (
    <Router>
      <div className="app-container">
        <Sidebar isOpen={isSidebarOpen} toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
        
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Introduction />} />
            <Route path="/simplex" element={<Simplex />} />
            <Route path="/max-flow" element={<MaxFlow />} />
            <Route path="/bipartite" element={<BipartiteMatching />} />
            <Route path="/stable-marriage" element={<StableMarriage />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App

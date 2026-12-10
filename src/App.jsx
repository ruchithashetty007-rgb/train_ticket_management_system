import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import { Train, Home, Search, Ticket, User, LogIn, LogOut, LayoutDashboard } from 'lucide-react'

import { useAuth } from './context/AuthContext'

import HomePage from './pages/Home'
import SearchTrains from './pages/SearchTrains'
import Login from './pages/Login'
import Register from './pages/Register'
import BookTicket from './pages/BookTicket'
import MyBookings from './pages/MyBookings'
import TicketPage from './pages/Ticket'
import AdminDashboard from './pages/AdminDashboard'

import './App.css'

function Navbar() {
  const { user, logout } = useAuth()

  return (
    <nav className="navbar">
      <NavLink to="/" className="logo">
        <Train size={28} />
        <span>RailEase</span>
      </NavLink>

      <div className="navbar-links">
        <NavLink to="/">
          <Home size={17} /> Home
        </NavLink>

        <NavLink to="/search">
          <Search size={17} /> Search Trains
        </NavLink>

        <NavLink to="/my-bookings">
          <Ticket size={17} /> My Bookings
        </NavLink>

        <NavLink to="/admin">
          <LayoutDashboard size={17} /> Admin
        </NavLink>

        {user ? (
          <button className="nav-button" onClick={logout}>
            <LogOut size={17} /> Logout
          </button>
        ) : (
          <>
            <NavLink to="/login">
              <LogIn size={17} /> Login
            </NavLink>

            <NavLink to="/register" className="register-link">
              <User size={17} /> Register
            </NavLink>
          </>
        )}
      </div>
    </nav>
  )
}

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Navbar />

        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/search" element={<SearchTrains />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/book-ticket" element={<BookTicket />} />
            <Route path="/my-bookings" element={<MyBookings />} />
            <Route path="/ticket" element={<TicketPage />} />
            <Route path="/admin" element={<AdminDashboard />} />

            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>

        <footer className="footer">
          <p>© 2026 RailEase | Train Ticket Management System</p>
          <p>Travel Smart. Travel Easy.</p>
        </footer>
      </div>
    </BrowserRouter>
  )
}

export default App
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Navigate,
  useLocation
} from 'react-router-dom'

import {
  Train,
  Home,
  Ticket,
  User,
  LogIn,
  LogOut,
  LayoutDashboard
} from 'lucide-react'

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


// Protected Route
function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return <p>Checking login...</p>
  }

  if (!user) {
    return (
      <Navigate
        to="/login"
        state={{ from: location }}
        replace
      />
    )
  }

  return children
}


// Navigation Bar
function Navbar() {
  const { user, loading, logout } = useAuth()

  return (
    <nav className="navbar">

      <NavLink to="/" className="logo">
        <Train size={28} />
        <span>RailEase</span>
      </NavLink>

      <div className="navbar-links">

        <NavLink to="/">
          <Home size={17} />
          Home
        </NavLink>

        {!loading && user && (
          <>
            <NavLink to="/my-bookings">
              <Ticket size={17} />
              My Bookings
            </NavLink>

            <NavLink to="/admin">
              <LayoutDashboard size={17} />
              Admin
            </NavLink>
          </>
        )}

        {!loading && (
          user ? (
            <button
              className="nav-button"
              onClick={logout}
            >
              <LogOut size={17} />
              Logout
            </button>
          ) : (
            <>
              <NavLink to="/login">
                <LogIn size={17} />
                Login
              </NavLink>

              <NavLink
                to="/register"
                className="register-link"
              >
                <User size={17} />
                Register
              </NavLink>
            </>
          )
        )}

      </div>
    </nav>
  )
}


// Main App
function App() {
  return (
    <BrowserRouter>

      <div className="app">

        <Navbar />

        <main>
          <Routes>

            {/* Public Routes */}
            <Route
              path="/"
              element={<HomePage />}
            />

            {/* Search results page remains functional */}
            <Route
              path="/search"
              element={<SearchTrains />}
            />

            <Route
              path="/login"
              element={<Login />}
            />

            <Route
              path="/register"
              element={<Register />}
            />


            {/* Protected Routes */}
            <Route
              path="/book-ticket"
              element={
                <ProtectedRoute>
                  <BookTicket />
                </ProtectedRoute>
              }
            />

            <Route
              path="/my-bookings"
              element={
                <ProtectedRoute>
                  <MyBookings />
                </ProtectedRoute>
              }
            />

            <Route
              path="/ticket"
              element={
                <ProtectedRoute>
                  <TicketPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />


            {/* Unknown Routes */}
            <Route
              path="*"
              element={<Navigate to="/" replace />}
            />

          </Routes>
        </main>

        <footer className="footer">
          <p>
            © 2026 RailEase. All Rights Reserved.
          </p>
        </footer>

      </div>

    </BrowserRouter>
  )
}

export default App

import { useState } from 'react'
import {
  Link,
  useNavigate,
  useLocation
} from 'react-router-dom'

import { Mail, Lock, Train } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const navigate = useNavigate()
  const location = useLocation()

  const { login } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleLogin(e) {
    e.preventDefault()

    setError('')
    setLoading(true)

    try {
      await login(email.trim(), password)

      // Return the user to the page they originally wanted
      const previousPage = location.state?.from

      if (previousPage) {
        navigate(
          previousPage.pathname +
          (previousPage.search || '') +
          (previousPage.hash || ''),
          {
            state: previousPage.state,
            replace: true
          }
        )
      } else {
        navigate('/', { replace: true })
      }

    } catch (err) {
      console.error('Login error:', err)
      setError(err.message || 'Invalid email or password.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">

        <div className="auth-icon">
          <Train size={35} />
        </div>

        <h1>Welcome Back!</h1>

        <p>
          Login to continue your journey with RailEase.
        </p>

        <form onSubmit={handleLogin}>

          <label>Email Address</label>

          <div className="input-box">
            <Mail size={18} />

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>

          <label>Password</label>

          <div className="input-box">
            <Lock size={18} />

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </div>

          {error && (
            <p className="auth-error">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="auth-button"
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>

        </form>

        <p className="auth-switch">
          Don't have an account?{' '}
          <Link to="/register">Register</Link>
        </p>

      </div>
    </div>
  )
}
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { User, Phone, Mail, Ticket, Train } from 'lucide-react'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from '../context/AuthContext'

export default function BookTicket() {
  const location = useLocation()
  const navigate = useNavigate()
  const { user } = useAuth()

  const train = location.state?.train
  const date = location.state?.date || ''

  const [passenger, setPassenger] = useState({
    name: '',
    age: '',
    gender: '',
    email: user?.email || '',
    phone: ''
  })

  const [seatClass, setSeatClass] = useState('Sleeper')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  if (!train) {
    return (
      <div className="booking-page">
        <h2>No train selected</h2>
        <button onClick={() => navigate('/search')}>
          Search Trains
        </button>
      </div>
    )
  }

  function handleChange(e) {
    setPassenger({
      ...passenger,
      [e.target.name]: e.target.value
    })
  }

  async function handleBooking(e) {
    e.preventDefault()
    setError('')

    if (!user) {
      setError('Please login before booking.')
      return
    }

    if (!train.id) {
      setError('Train ID is missing. Please search again.')
      return
    }

    setLoading(true)

    try {
      const bookingData = {
        user_id: user.id,
        train_id: train.id,
        passenger_name: passenger.name.trim(),
        passenger_age: Number(passenger.age),
        passenger_gender: passenger.gender,
        passenger_email: passenger.email.trim(),
        passenger_phone: passenger.phone.trim(),
        source_city: train.from,
        destination_city: train.to,
        journey_date: date,
        seat_class: seatClass,
        total_fare: Number(train.price),
        booking_status: 'Confirmed'
      }

      const { data, error } = await supabase
        .from('bookings')
        .insert([bookingData])
        .select()
        .single()

      if (error) throw error

      navigate('/ticket', {
        state: { booking: data, train }
      })

    } catch (err) {
      console.error('Booking error:', err)
      setError(err.message || 'Unable to complete booking.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="booking-page">
      <div className="booking-card">
        <h1>Book Your Ticket</h1>
        <p>Enter passenger details to continue.</p>

        <div className="selected-train">
          <Train size={25} />

          <div>
            <h3>{train.name}</h3>
            <p>Train No: {train.number}</p>
            <p>{train.from} → {train.to}</p>
            <p>Journey Date: {date}</p>
            <h3>Ticket Price: ₹{train.price}</h3>
          </div>
        </div>

        <form onSubmit={handleBooking}>
          <label>Passenger Name</label>
          <div className="input-box">
            <User size={18} />
            <input
              type="text"
              name="name"
              placeholder="Enter passenger name"
              value={passenger.name}
              onChange={handleChange}
              required
            />
          </div>

          <label>Age</label>
          <div className="input-box">
            <input
              type="number"
              name="age"
              placeholder="Enter age"
              min="1"
              max="120"
              value={passenger.age}
              onChange={handleChange}
              required
            />
          </div>

          <label>Gender</label>
          <select
            name="gender"
            value={passenger.gender}
            onChange={handleChange}
            required
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>

          <label>Email Address</label>
          <div className="input-box">
            <Mail size={18} />
            <input
              type="email"
              name="email"
              placeholder="Enter email"
              value={passenger.email}
              onChange={handleChange}
              required
            />
          </div>

          <label>Phone Number</label>
          <div className="input-box">
            <Phone size={18} />
            <input
              type="tel"
              name="phone"
              placeholder="Enter phone number"
              value={passenger.phone}
              onChange={handleChange}
              required
            />
          </div>

          <label>Seat Class</label>
          <select
            value={seatClass}
            onChange={e => setSeatClass(e.target.value)}
          >
            <option value="Sleeper">Sleeper</option>
            <option value="AC 3 Tier">AC 3 Tier</option>
            <option value="AC 2 Tier">AC 2 Tier</option>
            <option value="AC First Class">AC First Class</option>
          </select>

          {error && (
            <p className="auth-error">{error}</p>
          )}

          <button
            type="submit"
            className="auth-button"
            disabled={loading}
          >
            <Ticket size={18} />
            {loading ? 'Booking...' : 'Confirm Booking'}
          </button>
        </form>
      </div>
    </div>
  )
}
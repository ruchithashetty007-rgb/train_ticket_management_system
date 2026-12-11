import { useEffect, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import {
  Ticket,
  Train,
  Calendar,
  Trash2,
  RefreshCw
} from 'lucide-react'

import { supabase } from '../lib/supabaseClient'
import { useAuth } from '../context/AuthContext'

export default function MyBookings() {
  const navigate = useNavigate()
  const location = useLocation()

  const { user, loading: authLoading } = useAuth()

  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function fetchBookings() {
    if (!user) {
      setBookings([])
      setLoading(false)
      return
    }

    setLoading(true)
    setError('')

    try {
      const { data, error } = await supabase
        .from('bookings')
        .select(`
          *,
          train:trains(*)
        `)
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      if (error) throw error

      setBookings(data || [])

    } catch (err) {
      console.error(err)
      setError(err.message || 'Unable to load bookings.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (authLoading) return

    if (!user) {
      setBookings([])
      setLoading(false)

      navigate('/login', {
        replace: true,
        state: { from: location }
      })

      return
    }

    fetchBookings()
  }, [user, authLoading])

  async function cancelBooking(id) {
    if (!user) return

    const confirmed = window.confirm(
      'Are you sure you want to cancel this booking?'
    )

    if (!confirmed) return

    try {
      const { error } = await supabase
        .from('bookings')
        .update({ booking_status: 'Cancelled' })
        .eq('id', id)
        .eq('user_id', user.id)

      if (error) throw error

      alert('Booking cancelled successfully!')

      await fetchBookings()

    } catch (err) {
      console.error(err)
      alert(err.message || 'Unable to cancel booking.')
    }
  }

  if (authLoading || loading) {
    return (
      <div className="my-bookings-page">
        <h2>Loading your bookings...</h2>
      </div>
    )
  }

  // Never render booking information without authentication.
  if (!user) return null

  return (
    <div className="my-bookings-page">

      <div className="page-heading">
        <h1>My Bookings</h1>
        <p>View and manage your train reservations.</p>
      </div>

      {error && (
        <div className="auth-error">
          {error}
          <button onClick={fetchBookings}>
            <RefreshCw size={16} /> Retry
          </button>
        </div>
      )}

      {!error && bookings.length === 0 ? (

        <div className="empty-bookings">
          <Ticket size={55} />
          <h2>No Bookings Yet</h2>
          <p>Your booked tickets will appear here.</p>

          <button onClick={() => navigate('/search')}>
            Search Trains
          </button>
        </div>

      ) : (

        <div className="booking-list">

          {bookings.map(booking => {
            const train = booking.train

            return (
              <div className="my-booking-card" key={booking.id}>

                <div className="booking-card-header">
                  <div>
                    <Train size={24} />
                    <h3>
                      {train?.train_name || 'Train Details Unavailable'}
                    </h3>
                    <p>
                      Train No: {train?.train_number || 'N/A'}
                    </p>
                  </div>

                  <span className="booking-status">
                    {booking.booking_status}
                  </span>
                </div>

                <div className="booking-route">
                  <div>
                    <h3>{booking.source_city}</h3>
                    <p>Departure</p>
                  </div>

                  <div className="route-arrow">→</div>

                  <div>
                    <h3>{booking.destination_city}</h3>
                    <p>Destination</p>
                  </div>
                </div>

                <div className="booking-details">
                  <p>
                    <Calendar size={16} />
                    Journey Date: {booking.journey_date}
                  </p>

                  <p>Passenger: {booking.passenger_name}</p>
                  <p>Seat Class: {booking.seat_class}</p>
                  <p>Ticket Price: ₹{booking.total_fare}</p>
                </div>

                <div className="booking-actions">
                  <button
                    onClick={() => navigate('/ticket', {
                      state: { booking, train }
                    })}
                  >
                    View Ticket
                  </button>

                  {booking.booking_status !== 'Cancelled' && (
                    <button
                      className="cancel-button"
                      onClick={() => cancelBooking(booking.id)}
                    >
                      <Trash2 size={16} />
                      Cancel
                    </button>
                  )}
                </div>

              </div>
            )
          })}

        </div>
      )}

    </div>
  )
}
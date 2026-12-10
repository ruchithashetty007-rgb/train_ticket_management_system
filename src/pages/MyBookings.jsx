import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Ticket, Train, Calendar, Trash2 } from 'lucide-react'

export default function MyBookings() {
  const navigate = useNavigate()
  const [bookings, setBookings] = useState([])

  useEffect(() => {
    const savedBookings = JSON.parse(
      localStorage.getItem('bookings') || '[]'
    )

    setBookings(savedBookings)
  }, [])

  function cancelBooking(id) {
    const confirmCancel = window.confirm(
      'Are you sure you want to cancel this booking?'
    )

    if (!confirmCancel) return

    const updatedBookings = bookings.filter(
      booking => booking.id !== id
    )

    localStorage.setItem('bookings', JSON.stringify(updatedBookings))
    setBookings(updatedBookings)
  }

  return (
    <div className="my-bookings-page">

      <div className="page-heading">
        <h1>My Bookings</h1>
        <p>View and manage your train reservations.</p>
      </div>

      {bookings.length === 0 ? (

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

          {bookings.map(booking => (

            <div className="my-booking-card" key={booking.id}>

              <div className="booking-card-header">
                <div>
                  <Train size={24} />
                  <h3>{booking.train.name}</h3>
                  <p>Train No: {booking.train.number}</p>
                </div>

                <span className="booking-status">
                  {booking.status}
                </span>
              </div>

              <div className="booking-route">
                <div>
                  <h3>{booking.train.from}</h3>
                  <p>Departure</p>
                </div>

                <div className="route-arrow">→</div>

                <div>
                  <h3>{booking.train.to}</h3>
                  <p>Destination</p>
                </div>
              </div>

              <div className="booking-details">
                <p>
                  <Calendar size={16} />
                  Journey Date: {booking.date}
                </p>

                <p>
                  Passenger: {booking.passenger.name}
                </p>

                <p>
                  Ticket Price: ₹{booking.train.price}
                </p>
              </div>

              <div className="booking-actions">

                <button
                  onClick={() => navigate('/ticket', {
                    state: { booking }
                  })}
                >
                  View Ticket
                </button>

                <button
                  className="cancel-button"
                  onClick={() => cancelBooking(booking.id)}
                >
                  <Trash2 size={16} />
                  Cancel
                </button>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  )
}
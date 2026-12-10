import { useEffect, useState } from 'react'
import { Train, Users, Ticket, IndianRupee, Trash2 } from 'lucide-react'

export default function AdminDashboard() {
  const [bookings, setBookings] = useState([])

  useEffect(() => {
    loadBookings()
  }, [])

  function loadBookings() {
    const savedBookings = JSON.parse(
      localStorage.getItem('bookings') || '[]'
    )

    setBookings(savedBookings)
  }

  function deleteBooking(id) {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this booking?'
    )

    if (!confirmDelete) return

    const updatedBookings = bookings.filter(
      booking => booking.id !== id
    )

    localStorage.setItem('bookings', JSON.stringify(updatedBookings))
    setBookings(updatedBookings)
  }

  const totalRevenue = bookings.reduce(
    (total, booking) => total + Number(booking.train.price),
    0
  )

  return (
    <div className="admin-page">

      <div className="admin-heading">
        <h1>Admin Dashboard</h1>
        <p>Manage and monitor train ticket bookings.</p>
      </div>

      <div className="admin-stats">

        <div className="stat-card">
          <Ticket size={28} />
          <h2>{bookings.length}</h2>
          <p>Total Bookings</p>
        </div>

        <div className="stat-card">
          <Users size={28} />
          <h2>
            {new Set(bookings.map(b => b.passenger.email)).size}
          </h2>
          <p>Total Passengers</p>
        </div>

        <div className="stat-card">
          <IndianRupee size={28} />
          <h2>₹{totalRevenue}</h2>
          <p>Total Booking Value</p>
        </div>

        <div className="stat-card">
          <Train size={28} />
          <h2>{new Set(bookings.map(b => b.train.number)).size}</h2>
          <p>Trains Booked</p>
        </div>

      </div>

      <div className="admin-table-section">

        <h2>All Bookings</h2>

        {bookings.length === 0 ? (

          <p className="no-bookings">
            No bookings available yet.
          </p>

        ) : (

          <div className="table-wrapper">
            <table>

              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Passenger</th>
                  <th>Train</th>
                  <th>Route</th>
                  <th>Journey Date</th>
                  <th>Amount</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {bookings.map(booking => (

                  <tr key={booking.id}>
                    <td>RE{booking.id}</td>
                    <td>{booking.passenger.name}</td>
                    <td>{booking.train.name}</td>
                    <td>
                      {booking.train.from} → {booking.train.to}
                    </td>
                    <td>{booking.date}</td>
                    <td>₹{booking.train.price}</td>
                    <td>
                      <button
                        className="delete-button"
                        onClick={() => deleteBooking(booking.id)}
                      >
                        <Trash2 size={16} />
                        Delete
                      </button>
                    </td>
                  </tr>

                ))}
              </tbody>

            </table>
          </div>

        )}

      </div>

    </div>
  )
}
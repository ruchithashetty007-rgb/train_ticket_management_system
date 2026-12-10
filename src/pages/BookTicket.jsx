import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { User, Phone, Mail, Ticket, Train } from 'lucide-react'

export default function BookTicket() {
  const location = useLocation()
  const navigate = useNavigate()

  const train = location.state?.train
  const date = location.state?.date || ''

  const [passenger, setPassenger] = useState({
    name: '',
    age: '',
    gender: '',
    email: '',
    phone: ''
  })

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

  function handleBooking(e) {
    e.preventDefault()

    const booking = {
      id: Date.now(),
      passenger,
      train,
      date,
      bookingDate: new Date().toLocaleDateString(),
      status: 'Confirmed'
    }

    const existingBookings = JSON.parse(
      localStorage.getItem('bookings') || '[]'
    )

    existingBookings.push(booking)

    localStorage.setItem('bookings', JSON.stringify(existingBookings))

    navigate('/ticket', {
      state: { booking }
    })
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
              placeholder="Enter 10-digit phone number"
              pattern="[0-9]{10}"
              value={passenger.phone}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="auth-button">
            <Ticket size={18} />
            Confirm Booking
          </button>

        </form>

      </div>
    </div>
  )
}
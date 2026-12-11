import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Train,
  MapPin,
  CalendarDays,
  Search,
  ArrowLeftRight,
  Ticket,
  Clock,
  ChevronDown,
  ShieldCheck
} from 'lucide-react'
import './Home.css'

export default function Home() {
  const navigate = useNavigate()

  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [date, setDate] = useState('')
  const [quota, setQuota] = useState('General')
  const [concession, setConcession] = useState('None')

  const today = new Date()
  .toLocaleDateString('en-CA')

  const handleSearch = (e) => {
    e.preventDefault()

    if (!from || !to || !date) {
      alert('Please enter all journey details.')
      return
    }

    if (from === to) {
      alert('Departure and destination cannot be the same.')
      return
    }

    navigate('/search', {
      state: { from, to, date, quota, concession }
    })
  }

  const swapCities = () => {
    setFrom(to)
    setTo(from)
  }

  return (
    <div className="home-page">

      {/* Travel Advisory */}
      <div className="travel-advisory">
        <span>TRAVEL ADVISORY:</span>
        Passengers are advised to check train running status,
        platform information and coach position before commencing their journey.
      </div>

      {/* Hero Section */}
      <section className="home-hero">

        <div className="hero-overlay"></div>

        <div className="hero-content">

          <div className="hero-text">
            <span className="hero-tag">
              <ShieldCheck size={15} />
              YOUR JOURNEY, OUR PRIORITY
            </span>

            <h1>
              Your journey,<br />
              <span>made simple.</span>
            </h1>

            <p>
              Discover destinations, explore train routes
              and book your next journey with RailEase.
            </p>
          </div>

          {/* Search Panel */}
          <div className="booking-panel">

            <div className="booking-heading">
              <div className="booking-icon">
                <Train size={25} />
              </div>

              <div>
                <h2>Book Your Journey</h2>
                <p>Find the perfect train for your trip</p>
              </div>
            </div>

            <form onSubmit={handleSearch}>

              <div className="booking-grid">

                {/* From */}
                <div className="booking-input">
                  <label>FROM</label>

                  <div className="booking-input-box">
                    <MapPin size={19} />

                    <select
                      value={from}
                      onChange={(e) => setFrom(e.target.value)}
                    >
                      <option value="">Select Source</option>
                      <option value="Bangalore">Bangalore</option>
                      <option value="Delhi">Delhi</option>
                      <option value="Chennai">Chennai</option>
                      <option value="Hyderabad">Hyderabad</option>
                    </select>
                  </div>
                </div>

                {/* Swap */}
                <button
                  type="button"
                  className="home-swap-button"
                  onClick={swapCities}
                  aria-label="Swap cities"
                >
                  <ArrowLeftRight size={19} />
                </button>

                {/* To */}
                <div className="booking-input">
                  <label>TO</label>

                  <div className="booking-input-box">
                    <MapPin size={19} />

                    <select
                      value={to}
                      onChange={(e) => setTo(e.target.value)}
                    >
                      <option value="">Select Destination</option>
                      <option value="Bangalore">Bangalore</option>
                      <option value="Delhi">Delhi</option>
                      <option value="Chennai">Chennai</option>
                      <option value="Hyderabad">Hyderabad</option>
                    </select>
                  </div>
                </div>

                {/* Date */}
                <div className="booking-input">
                  <label>JOURNEY DATE</label>

                  <div className="booking-input-box">
                    <CalendarDays size={19} />

                    <input
                      type="date"
                      min={today}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                    />
                  </div>
                </div>

                {/* Quota */}
                <div className="booking-input">
                  <label>QUOTA</label>

                  <div className="booking-input-box">
                    <Ticket size={19} />

                    <select
                      value={quota}
                      onChange={(e) => setQuota(e.target.value)}
                    >
                      <option>General</option>
                      <option>Tatkal</option>
                      <option>Premium Tatkal</option>
                      <option>Ladies</option>
                    </select>
                  </div>
                </div>

                {/* Concession */}
                <div className="booking-input">
                  <label>CONCESSION</label>

                  <div className="booking-input-box">
                    <ShieldCheck size={19} />

                    <select
                      value={concession}
                      onChange={(e) => setConcession(e.target.value)}
                    >
                      <option value="None">None</option>
                      <option value="Senior Citizen">Senior Citizen</option>
                      <option value="Student">Student</option>
                    </select>
                  </div>
                </div>

                {/* Search */}
                <button type="submit" className="home-search-button">
                  <Search size={19} />
                  Search Trains
                </button>

              </div>
            </form>

            <div className="booking-footer">
              <ShieldCheck size={15} />
              Simple booking. Comfortable journeys.
            </div>

          </div>
        </div>
      </section>

      {/* Quick Services */}
      <section className="quick-services">

        <div className="services-heading">
          <span>QUICK SERVICES</span>
          <h2>Everything you need for your journey</h2>
        </div>

        <div className="services-grid">

          <div
            className="service-card"
            onClick={() => navigate('/my-bookings')}
          >
            <div className="service-icon">
              <Ticket size={25} />
            </div>

            <div>
              <h3>My Bookings</h3>
              <p>View and manage your tickets</p>
            </div>
          </div>

          <div
            className="service-card"
            onClick={() => navigate('/search')}
          >
            <div className="service-icon">
              <Clock size={25} />
            </div>

            <div>
              <h3>Train Schedule</h3>
              <p>Explore available train timings</p>
            </div>
          </div>

          <div
            className="service-card"
            onClick={() => navigate('/my-bookings')}
          >
            <div className="service-icon">
              <ShieldCheck size={25} />
            </div>

            <div>
              <h3>PNR Status</h3>
              <p>Check your booking information</p>
            </div>
          </div>

        </div>
      </section>

    </div>
  )
}
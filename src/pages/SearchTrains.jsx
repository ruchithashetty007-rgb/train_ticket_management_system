import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import {
  Search,
  ArrowLeftRight,
  MapPin,
  CalendarDays,
  Clock,
  Train,
  ArrowRight,
  Armchair
} from 'lucide-react'
import './SearchTrains.css'

const trainData = [
  {
    number: '12627',
    name: 'Karnataka Express',
    from: 'Bangalore',
    to: 'Delhi',
    departure: '19:20',
    arrival: '10:30',
    duration: '15h 10m',
    price: 850,
    seats: 45
  },
  {
    number: '12007',
    name: 'Shatabdi Express',
    from: 'Bangalore',
    to: 'Chennai',
    departure: '06:00',
    arrival: '11:00',
    duration: '5h 00m',
    price: 650,
    seats: 32
  },
  {
    number: '12649',
    name: 'Sampark Kranti Express',
    from: 'Bangalore',
    to: 'Delhi',
    departure: '20:00',
    arrival: '12:15',
    duration: '16h 15m',
    price: 900,
    seats: 28
  },
  {
    number: '12785',
    name: 'Kacheguda Express',
    from: 'Bangalore',
    to: 'Hyderabad',
    departure: '18:30',
    arrival: '06:15',
    duration: '11h 45m',
    price: 550,
    seats: 40
  }
]

export default function SearchTrains() {
  const location = useLocation()
  const navigate = useNavigate()

  const [from, setFrom] = useState(location.state?.from || '')
  const [to, setTo] = useState(location.state?.to || '')
  const [date, setDate] = useState('')
  const [searched, setSearched] = useState(false)

  const today = new Date().toISOString().split('T')[0]

  const results = trainData.filter(
    train =>
      train.from.toLowerCase() === from.trim().toLowerCase() &&
      train.to.toLowerCase() === to.trim().toLowerCase()
  )

  function handleSearch(event) {
    event.preventDefault()

    if (!from.trim() || !to.trim() || !date) {
      alert('Please enter departure city, destination and journey date.')
      return
    }

    if (from.trim().toLowerCase() === to.trim().toLowerCase()) {
      alert('Departure and destination cities cannot be the same.')
      return
    }

    setSearched(true)
  }

  function swapCities() {
    setFrom(to)
    setTo(from)
  }

  return (
    <main className="search-page">

      <section className="search-heading">
        <span className="heading-tag">YOUR JOURNEY STARTS HERE</span>
        <h1>Find Your <span>Train</span></h1>
        <p>Search trains, compare timings and book your journey easily.</p>
      </section>

      <section className="search-box">

        <div className="search-box-title">
          <div className="search-title-icon">
            <Train size={23} />
          </div>

          <div>
            <h2>Plan Your Journey</h2>
            <p>Enter your travel details below</p>
          </div>
        </div>

        <form onSubmit={handleSearch} className="search-form">

          <div className="search-field">
            <label htmlFor="from">FROM</label>

            <div className="input-wrapper">
              <MapPin size={19} />
              <input
                id="from"
                type="text"
                placeholder="Departure city"
                value={from}
                onChange={e => setFrom(e.target.value)}
              />
            </div>
          </div>

          <button
            type="button"
            className="swap-button"
            onClick={swapCities}
            aria-label="Swap departure and destination"
          >
            <ArrowLeftRight size={20} />
          </button>

          <div className="search-field">
            <label htmlFor="to">TO</label>

            <div className="input-wrapper">
              <MapPin size={19} />
              <input
                id="to"
                type="text"
                placeholder="Destination city"
                value={to}
                onChange={e => setTo(e.target.value)}
              />
            </div>
          </div>

          <div className="search-field date-field">
            <label htmlFor="date">JOURNEY DATE</label>

            <div className="input-wrapper">
              <CalendarDays size={19} />
              <input
                id="date"
                type="date"
                min={today}
                value={date}
                onChange={e => setDate(e.target.value)}
              />
            </div>
          </div>

          <button type="submit" className="search-button">
            <Search size={19} />
            Search Trains
            <ArrowRight size={18} />
          </button>

        </form>

        <div className="search-note">
          <Clock size={15} />
          Find your preferred train and plan ahead.
        </div>

      </section>

      {searched && (
        <section className="train-results">

          <div className="results-heading">
            <div>
              <h2>Available Trains</h2>
              <p>
                {from} <ArrowRight size={14} /> {to}
              </p>
            </div>

            <span className="results-count">
              {results.length} trains found
            </span>
          </div>

          {results.length > 0 ? (
            results.map(train => (
              <div className="train-result-card" key={train.number}>

                <div className="train-info">
                  <div className="train-icon">
                    <Train size={23} />
                  </div>

                  <div>
                    <h3>{train.name}</h3>
                    <p>Train No: {train.number}</p>
                  </div>
                </div>

                <div className="train-timing">
                  <div>
                    <h3>{train.departure}</h3>
                    <p>{train.from}</p>
                  </div>

                  <div className="duration">
                    <span>{train.duration}</span>
                    <div className="duration-line"></div>
                  </div>

                  <div>
                    <h3>{train.arrival}</h3>
                    <p>{train.to}</p>
                  </div>
                </div>

                <div className="train-price">
                  <h3>₹{train.price}</h3>
                  <p>Starting fare</p>
                  <span><Armchair size={14} /> {train.seats} seats</span>
                </div>

                <button
                  className="book-button"
                  onClick={() =>
                    navigate('/book-ticket', {
                      state: { train, date }
                    })
                  }
                >
                  Book Now
                  <ArrowRight size={16} />
                </button>

              </div>
            ))
          ) : (
            <div className="no-results">
              <Train size={38} />
              <h3>No trains found</h3>
              <p>Try another route. Available sample routes include Bangalore–Delhi, Bangalore–Chennai and Bangalore–Hyderabad.</p>
            </div>
          )}

        </section>
      )}

    </main>
  )
}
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
  Armchair,
  ShieldCheck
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

  const {
    from = '',
    to = '',
    date = '',
    quota = 'General',
    concession = 'None'
  } = location.state || {}

  const [editSearch, setEditSearch] = useState(false)

  const [searchFrom, setSearchFrom] = useState(from)
  const [searchTo, setSearchTo] = useState(to)
  const [searchDate, setSearchDate] = useState(date)

  const [activeSearch, setActiveSearch] = useState({
    from,
    to,
    date
  })

  const [searched, setSearched] = useState(
    Boolean(from && to && date)
  )

  const today = new Date().toLocaleDateString('en-CA')

  const results = trainData.filter(
    train =>
      train.from.toLowerCase() === activeSearch.from.trim().toLowerCase() &&
      train.to.toLowerCase() === activeSearch.to.trim().toLowerCase()
  )

  function handleSearch(event) {
    event.preventDefault()

    if (!searchFrom.trim() || !searchTo.trim() || !searchDate) {
      alert('Please enter all journey details.')
      return
    }

    if (searchFrom.trim().toLowerCase() === searchTo.trim().toLowerCase()) {
      alert('Departure and destination cannot be the same.')
      return
    }

    const newSearch = {
      from: searchFrom,
      to: searchTo,
      date: searchDate
    }

    setActiveSearch(newSearch)
    setSearched(true)
    setEditSearch(false)

    navigate('/search', {
      state: {
        ...newSearch,
        quota,
        concession
      },
      replace: true
    })
  }

  function swapCities() {
    setSearchFrom(searchTo)
    setSearchTo(searchFrom)
  }

  return (
    <main className="search-page">

      {/* Heading */}
      <section className="search-heading">
        <span className="heading-tag">
          <ShieldCheck size={15} />
          YOUR JOURNEY STARTS HERE
        </span>

        <h1>
          Find Your <span>Train</span>
        </h1>

        <p>
          Search trains, compare timings and book your journey easily.
        </p>
      </section>

      {/* Journey Details */}
      <section className="search-box">

        <div className="search-box-title">
          <div className="search-title-icon">
            <Train size={23} />
          </div>

          <div>
            <h2>Your Journey Details</h2>
            <p>Review your selected travel information</p>
          </div>
        </div>

        {from && to && date && !editSearch ? (

          <div className="selected-journey">

            <div className="journey-detail">
              <MapPin size={22} />

              <div>
                <small>FROM</small>
                <strong>{activeSearch.from}</strong>
              </div>
            </div>

            <div className="journey-arrow">
              <ArrowRight size={23} />
            </div>

            <div className="journey-detail">
              <MapPin size={22} />

              <div>
                <small>TO</small>
                <strong>{activeSearch.to}</strong>
              </div>
            </div>

            <div className="journey-detail">
              <CalendarDays size={22} />

              <div>
                <small>JOURNEY DATE</small>
                <strong>{activeSearch.date}</strong>
              </div>
            </div>

            <button
              type="button"
              className="modify-search-button"
              onClick={() => setEditSearch(true)}
            >
              <Search size={16} />
              Modify Search
            </button>

          </div>

        ) : (

          <form onSubmit={handleSearch} className="search-form">

            <div className="search-field">
              <label htmlFor="from">FROM</label>

              <div className="input-wrapper">
                <MapPin size={19} />

                <input
                  id="from"
                  type="text"
                  placeholder="Departure city"
                  value={searchFrom}
                  onChange={e => setSearchFrom(e.target.value)}
                />
              </div>
            </div>

            <button
              type="button"
              className="swap-button"
              onClick={swapCities}
              aria-label="Swap cities"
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
                  value={searchTo}
                  onChange={e => setSearchTo(e.target.value)}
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
                  value={searchDate}
                  onChange={e => setSearchDate(e.target.value)}
                />
              </div>
            </div>

            <button type="submit" className="search-button">
              <Search size={18} />
              Search Trains
              <ArrowRight size={17} />
            </button>

          </form>

        )}

        <div className="search-note">
          <ShieldCheck size={16} />
          Quota: {quota} <span>|</span> Concession: {concession}
        </div>

      </section>

      {/* Train Results */}
      {searched && (

        <section className="train-results">

          <div className="results-heading">

            <div>
              <span className="results-tag">TRAIN AVAILABILITY</span>
              <h2>Available Trains</h2>

              <p className="route-text">
                {activeSearch.from}
                <ArrowRight size={16} />
                {activeSearch.to}
              </p>
            </div>

            <span className="results-count">
              {results.length} {results.length === 1 ? 'Train' : 'Trains'} Found
            </span>

          </div>

          {results.length > 0 ? (

            results.map(train => (

              <div className="train-result-card" key={train.number}>

                <div className="train-info">
                  <div className="train-icon">
                    <Train size={25} />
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

                  <span>
                    <Armchair size={15} />
                    {train.seats} seats
                  </span>
                </div>

                <button
                  className="book-button"
                  onClick={() =>
                    navigate('/book-ticket', {
                      state: {
                        train,
                        date: activeSearch.date,
                        quota,
                        concession
                      }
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

              <div className="no-results-icon">
                <Train size={35} />
              </div>

              <h3>No Trains Found</h3>

              <p>
                Sorry, no sample trains are currently available
                for this route.
              </p>

              <button
                className="modify-search-button"
                onClick={() => setEditSearch(true)}
              >
                Modify Journey
              </button>

            </div>

          )}

        </section>

      )}

    </main>
  )
}
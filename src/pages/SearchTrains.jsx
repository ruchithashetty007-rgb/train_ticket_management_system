import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import {
  Search,
  ArrowLeftRight,
  MapPin,
  CalendarDays,
  Train,
  ArrowRight,
  Armchair,
  ShieldCheck
} from 'lucide-react'

import { supabase } from '../lib/supabaseClient'
import './SearchTrains.css'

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

  const [trains, setTrains] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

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

  // Fetch trains from Supabase
  useEffect(() => {
    let isMounted = true

    async function fetchTrains() {
      setLoading(true)
      setError('')

      const { data, error } = await supabase
        .from('trains')
        .select('*')
        .eq('active', true)
        .order('departure_time', { ascending: true })

      if (!isMounted) return

      if (error) {
        console.error('Supabase Error Details:', {
          message: error.message,
          status: error.status,
          code: error.code,
          details: error.details,
          hint: error.hint
        })

        setError(error.message || 'Unable to load trains.')
        setTrains([])
      } else {
        const formattedTrains = data.map(train => ({
          id: train.id,
          number: train.train_number,
          name: train.train_name,
          from: train.source_city,
          to: train.destination_city,
          departure: train.departure_time?.slice(0, 5),
          arrival: train.arrival_time?.slice(0, 5),
          duration: train.duration,
          price: train.fare,
          seats: train.available_seats
        }))

        setTrains(formattedTrains)
      }

      setLoading(false)
    }

    fetchTrains()

    return () => {
      isMounted = false
    }
  }, [])

  // Filter trains
  const results = trains.filter(
    train =>
      train.from?.trim().toLowerCase() ===
        activeSearch.from.trim().toLowerCase() &&
      train.to?.trim().toLowerCase() ===
        activeSearch.to.trim().toLowerCase()
  )

  // Search trains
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

    if (searchDate < today) {
      alert('Please select today or a future date.')
      return
    }

    const newSearch = {
      from: searchFrom.trim(),
      to: searchTo.trim(),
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

  // Swap cities
  function swapCities() {
    setSearchFrom(searchTo)
    setSearchTo(searchFrom)
  }

  return (
    <main className="search-page">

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
                  required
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
                  required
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
                  required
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

            {!loading && !error && (
              <span className="results-count">
                {results.length} {results.length === 1 ? 'Train' : 'Trains'} Found
              </span>
            )}

          </div>

          {loading ? (

            <p className="no-results">Loading trains...</p>

          ) : error ? (

            <div className="no-results">
              <h3>Unable to Load Trains</h3>
              <p>{error}</p>
            </div>

          ) : results.length > 0 ? (

            results.map(train => (

              <div className="train-result-card" key={train.id}>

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
                  <h3>₹{Number(train.price).toFixed(2)}</h3>
                  <p>Starting fare</p>

                  <span>
                    <Armchair size={15} />
                    {train.seats} seats
                  </span>
                </div>

                <button
                  className="book-button"
                  disabled={Number(train.seats) <= 0}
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
                  {Number(train.seats) > 0 ? 'Book Now' : 'Sold Out'}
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
                Sorry, no trains are currently available for this route.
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

import { useState } from 'react'
import './App.css'

function App() {
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [date, setDate] = useState('')
  const [searched, setSearched] = useState(false)

  const trains = [
    { number: '12627', name: 'Karnataka Express', from: 'Bangalore', to: 'Delhi', time: '19:20', arrival: '10:30' },
    { number: '12007', name: 'Shatabdi Express', from: 'Bangalore', to: 'Chennai', time: '06:00', arrival: '11:00' },
    { number: '12649', name: 'Sampark Kranti Express', from: 'Bangalore', to: 'Delhi', time: '20:00', arrival: '12:15' },
  ]

  const results = trains.filter(
    (train) =>
      train.from.toLowerCase() === from.trim().toLowerCase() &&
      train.to.toLowerCase() === to.trim().toLowerCase()
  )

  function handleSearch(event) {
    event.preventDefault()
    setSearched(true)
  }

  return (
    <div className="app">
      <nav className="navbar">
        <h2>🚆 RailConnect</h2>
        <div>
          <a href="#home">Home</a>
          <a href="#search">Book Tickets</a>
          <a href="#about">About</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <h1>Your Journey Begins Here</h1>
        <p>Search trains and plan your next journey with RailConnect.</p>

        <form className="search-box" id="search" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="From (e.g. Bangalore)"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="To (e.g. Delhi)"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            required
          />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
          <button type="submit">Search Trains</button>
        </form>
      </section>

      {searched && (
        <section className="results">
          <h2>Available Trains</h2>
          {results.length > 0 ? (
            results.map((train) => (
              <div className="train-card" key={train.number}>
                <div>
                  <h3>{train.name}</h3>
                  <p>Train No: {train.number}</p>
                </div>
                <div>
                  <strong>{train.time}</strong>
                  <p>{train.from}</p>
                </div>
                <div>
                  <strong>{train.arrival}</strong>
                  <p>{train.to}</p>
                </div>
                <button onClick={() => alert('Booking feature coming soon!')}>
                  Book Now
                </button>
              </div>
            ))
          ) : (
            <p>No sample trains found. Try Bangalore to Delhi or Bangalore to Chennai.</p>
          )}
        </section>
      )}

      <footer id="about">
        <p>© 2026 RailConnect | Train Ticket Management System</p>
      </footer>
    </div>
  )
}

export default App
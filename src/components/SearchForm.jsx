import { useState } from 'react'
import { Search, MapPin, Calendar, ArrowLeftRight } from 'lucide-react'

export default function SearchForm({ onSearch }) {
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [date, setDate] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!from || !to || !date) {
      alert('Please fill in all fields.')
      return
    }

    if (from.toLowerCase() === to.toLowerCase()) {
      alert('Source and destination cannot be the same.')
      return
    }

    onSearch?.({ from, to, date })
  }

  const swapStations = () => {
    setFrom(to)
    setTo(from)
  }

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <div className="search-field">
        <label>
          <MapPin size={17} /> From
        </label>
        <input
          type="text"
          placeholder="Enter departure city"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          required
        />
      </div>

      <button
        type="button"
        className="swap-button"
        onClick={swapStations}
        aria-label="Swap stations"
      >
        <ArrowLeftRight size={20} />
      </button>

      <div className="search-field">
        <label>
          <MapPin size={17} /> To
        </label>
        <input
          type="text"
          placeholder="Enter destination city"
          value={to}
          onChange={(e) => setTo(e.target.value)}
          required
        />
      </div>

      <div className="search-field">
        <label>
          <Calendar size={17} /> Journey Date
        </label>
        <input
          type="date"
          value={date}
          min={new Date().toISOString().split('T')[0]}
          onChange={(e) => setDate(e.target.value)}
          required
        />
      </div>

      <button type="submit" className="search-button">
        <Search size={18} />
        Search Trains
      </button>
    </form>
  )
}
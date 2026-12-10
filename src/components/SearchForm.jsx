function SearchForm({ from, to, date, setFrom, setTo, setDate, onSearch }) {
  return (
    <form className="search-box" id="search" onSubmit={onSearch}>
      <input
        type="text"
        aria-label="From"
        placeholder="From (e.g. Bangalore)"
        value={from}
        onChange={(e) => setFrom(e.target.value)}
        required
      />
      <input
        type="text"
        aria-label="To"
        placeholder="To (e.g. Delhi)"
        value={to}
        onChange={(e) => setTo(e.target.value)}
        required
      />
      <input
        type="date"
        aria-label="Journey date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        required
      />
      <button type="submit">Search Trains</button>
    </form>
  )
}

export default SearchForm
import { Train, Clock, MapPin, ArrowRight } from 'lucide-react'

export default function TrainCard({ train, onBook }) {
  if (!train) return null

  return (
    <div className="train-card">
      <div className="train-card-header">
        <div className="train-icon">
          <Train size={24} />
        </div>

        <div>
          <h3>{train.name}</h3>
          <p>Train No: {train.number}</p>
        </div>
      </div>

      <div className="train-route">
        <div className="station">
          <h2>{train.time}</h2>
          <p>{train.from}</p>
        </div>

        <div className="route-line">
          <span></span>
          <ArrowRight size={18} />
        </div>

        <div className="station">
          <h2>{train.arrival}</h2>
          <p>{train.to}</p>
        </div>
      </div>

      <div className="train-details">
        <span>
          <Clock size={16} />
          Departure – {train.time}
        </span>

        <span>
          <MapPin size={16} />
          {train.from} to {train.to}
        </span>
      </div>

      <button
        className="book-button"
        onClick={() => onBook?.(train)}
      >
        Book Ticket
      </button>
    </div>
  )
}
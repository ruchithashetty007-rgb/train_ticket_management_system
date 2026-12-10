function TrainCard({ train, onBook }) {
  const trainName = train.name || train.train_name || "Express Train";
  const trainNumber = train.number || train.train_number || "";
  const source = train.from || train.source || "";
  const destination = train.to || train.destination || "";
  const departure = train.departure || train.departure_time || "08:00 AM";
  const arrival = train.arrival || train.arrival_time || "02:30 PM";
  const seats = train.seats ?? train.available_seats ?? 0;
  const price = train.price ?? train.fare ?? 0;

  const isSoldOut = seats <= 0;

  return (
    <div className="train-card">
      <div>
        <h3>
          {trainName} {trainNumber && `(${trainNumber})`}
        </h3>
        <p>
          <strong>Route:</strong> {source} → {destination}
        </p>
        <p>
          <strong>Timing:</strong> {departure} – {arrival}
        </p>
        <p>
          <strong>Available Seats:</strong>{" "}
          {isSoldOut ? "Sold Out" : `${seats} seats`} | <strong>Fare:</strong>{" "}
          ₹{price}
        </p>
      </div>

      <button
        type="button"
        onClick={() => onBook && onBook(train)}
        disabled={isSoldOut}
        style={isSoldOut ? { background: "#999", cursor: "not-allowed" } : {}}
      >
        {isSoldOut ? "Full" : "Book Ticket"}
      </button>
    </div>
  );
}

export default TrainCard;
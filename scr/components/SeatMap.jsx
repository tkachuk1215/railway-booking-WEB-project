function SeatMap({ seats, selectedSeats, setSelectedSeats, bookedSeats }) {

  const toggleSeat = (seat) => {
    if (bookedSeats.includes(seat)) return

    if (selectedSeats.includes(seat)) {
      setSelectedSeats(
        selectedSeats.filter((s) => s !== seat)
      )
    } else {
      setSelectedSeats([...selectedSeats, seat])
    }
  }

  return (
    <div>
      <h3>Схема місць</h3>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "10px",
          marginTop: "15px"
        }}
      >
        {seats.map((seat) => {
          const isBooked = bookedSeats.includes(seat)
          const isSelected = selectedSeats.includes(seat)

          return (
            <div
              key={seat}
              onClick={() => toggleSeat(seat)}
              style={{
                padding: "10px",
                textAlign: "center",
                borderRadius: "8px",
                cursor: isBooked ? "not-allowed" : "pointer",
                background: isBooked
                  ? "#e74c3c"
                  : isSelected
                  ? "#3498db"
                  : "#2ecc71",
                color: "white"
              }}
            >
              {seat}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default SeatMap

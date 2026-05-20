import { useParams } from "react-router-dom"
import { useState } from "react"
import trains from "../data/trains"
import WagonSelector from "../components/WagonSelector"
import SeatMap from "../components/SeatMap"
import BookingForm from "../components/BookingForm"

function Booking() {
  const { trainId } = useParams()
  const numericTrainId = Number(trainId)

  const train = trains.find(
    (t) => t.id === numericTrainId
  )

  const wagons = [1, 2, 3]
  const seats = Array.from({ length: 20 }, (_, i) => i + 1)

  // 🔑 ОКРЕМИЙ KEY ДЛЯ КОЖНОГО ПОТЯГА
  const storageKey = `bookings_${numericTrainId}`

  // 🔥 генерація "пасажирів"
  const generateRandomBookings = () => {
    const result = []

    wagons.forEach((wagon) => {
      const bookedCount = Math.floor(Math.random() * 4) + 3
      const bookedSeats = []

      while (bookedSeats.length < bookedCount) {
        const seat = Math.floor(Math.random() * 20) + 1
        if (!bookedSeats.includes(seat)) {
          bookedSeats.push(seat)
        }
      }

      result.push({
        trainId: numericTrainId,
        wagon,
        seats: bookedSeats
      })
    })

    return result
  }

  // 📦 LOAD + SEED
  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem(storageKey)

    if (saved) return JSON.parse(saved)

    const initial = generateRandomBookings()

    localStorage.setItem(storageKey, JSON.stringify(initial))

    return initial
  })

  const [selectedWagon, setSelectedWagon] = useState(1)
  const [selectedSeats, setSelectedSeats] = useState([])

  // 🟥 заброньовані місця тільки для цього потяга + вагона
  const bookedSeats = bookings
    .filter(
      (b) =>
        b.trainId === numericTrainId &&
        b.wagon === selectedWagon
    )
    .flatMap((b) => b.seats)

  // 💾 бронювання
  const handleBooking = (formData) => {
    const newBooking = {
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      trainId: numericTrainId,
      trainNumber: train?.number,
      from: train?.from,
      to: train?.to,
      wagon: selectedWagon,
      seats: selectedSeats
    }

    const updated = [...bookings, newBooking]

    setBookings(updated)

    localStorage.setItem(
      storageKey,
      JSON.stringify(updated)
    )

    alert("Бронювання успішне!")

    setSelectedSeats([])
  }

  return (
    <div className="container">
      <h1 className="title">
        Бронювання квитків
      </h1>

      <h2>
        Потяг {train?.number}
      </h2>

      <p>
        {train?.from} → {train?.to}
      </p>

      <WagonSelector
        wagons={wagons}
        selected={selectedWagon}
        setSelected={setSelectedWagon}
      />

      <SeatMap
        seats={seats}
        selectedSeats={selectedSeats}
        setSelectedSeats={setSelectedSeats}
        bookedSeats={bookedSeats}
      />

      <BookingForm
        selectedSeats={selectedSeats}
        onConfirm={handleBooking}
      />
    </div>
  )
}

export default Booking

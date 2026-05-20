import { useState } from "react"

function BookingForm({ selectedSeats, onConfirm }) {
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [email, setEmail] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!name || !phone || !email) {
      alert("Заповніть всі поля!")
      return
    }

    if (selectedSeats.length === 0) {
      alert("Оберіть хоча б одне місце!")
      return
    }

    const booking = {
      name,
      phone,
      email,
      seats: selectedSeats
    }

    onConfirm(booking)

    setName("")
    setPhone("")
    setEmail("")
  }

  return (
    <div style={{ marginTop: "30px" }}>
      <h3>Форма бронювання</h3>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Ім'я"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={inputStyle}
        />

        <input
          placeholder="Телефон"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          style={inputStyle}
        />

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
        />

        <button style={buttonStyle}>
          Забронювати
        </button>
      </form>
    </div>
  )
}

const inputStyle = {
  display: "block",
  width: "100%",
  padding: "10px",
  margin: "10px 0",
  borderRadius: "8px",
  border: "1px solid #ccc"
}

const buttonStyle = {
  padding: "10px 15px",
  background: "#0057b8",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer"
}

export default BookingForm

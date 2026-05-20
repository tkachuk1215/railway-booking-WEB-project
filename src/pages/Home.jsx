import { useState } from "react"
import trains from "../data/trains"
import TrainList from "../components/TrainList"
import "../styles/Search.css"

function Home() {
  const [search, setSearch] = useState("")

  const filteredTrains = trains.filter((train) => {
    const q = search.toLowerCase()

    return (
      train.number.toLowerCase().includes(q) ||
      train.from.toLowerCase().includes(q) ||
      train.to.toLowerCase().includes(q)
    )
  })

  return (
    <div className="container">
      <h1 className="title">
        🚆 Список потягів Укрзалізниці
      </h1>

      <input
        className="search-input"
        type="text"
        placeholder="Пошук за номером або маршрутом..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <TrainList trains={filteredTrains} />
    </div>
  )
}

export default Home

import { Link } from "react-router-dom"
import "../styles/TrainCard.css"

function TrainCard({ train }) {
  return (
    <div className="train-card">
      <h2 className="train-number">
        Потяг {train.number}
      </h2>

      <p className="route">
        {train.from} → {train.to}
      </p>

      <p className="train-info">
        Відправлення: {train.departure}
      </p>

      <p className="train-info">
        Тривалість: {train.duration}
      </p>

      <Link to={`/booking/${train.id}`}>
        <button className="details-btn">
          Детальніше
        </button>
      </Link>
    </div>
  )
}

export default TrainCard

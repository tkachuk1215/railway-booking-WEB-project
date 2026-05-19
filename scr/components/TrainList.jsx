import TrainCard from "./TrainCard"

function TrainList({ trains }) {
  if (trains.length === 0) {
    return (
      <p style={{ textAlign: "center", marginTop: "30px" }}>
        Нічого не знайдено 🚫
      </p>
    )
  }

  return (
    <div>
      {trains.map((train) => (
        <TrainCard key={train.id} train={train} />
      ))}
    </div>
  )
}

export default TrainList

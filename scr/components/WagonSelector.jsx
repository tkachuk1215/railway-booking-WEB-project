function WagonSelector({ wagons, selected, setSelected }) {
  return (
    <div style={{ margin: "20px 0" }}>
      <h3>Вибір вагона</h3>

      <div style={{ display: "flex", gap: "10px" }}>
        {wagons.map((w) => (
          <button
            key={w}
            onClick={() => setSelected(w)}
            style={{
              padding: "10px",
              borderRadius: "10px",
              border: "1px solid #ccc",
              background: selected === w ? "#0057b8" : "white",
              color: selected === w ? "white" : "black",
              cursor: "pointer"
            }}
          >
            Вагон {w}
          </button>
        ))}
      </div>
    </div>
  )
}

export default WagonSelector

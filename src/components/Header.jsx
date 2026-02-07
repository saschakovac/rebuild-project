export default function Header({ mapId, maps, onChangeMap }) {
  return (
    <header className="header">
      <div className="brand">
        <div className="brand__logo">CS</div>
        <div className="brand__text">
          <div className="brand__title">CSGOBoard Lite</div>
          <div className="brand__sub">Strategy planner (layout prototype)</div>
        </div>
      </div>

      <div className="header__controls">
        <label className="control">
          <span className="control__label">Map</span>
          <select
            className="select"
            value={mapId}
            onChange={(e) => onChangeMap(e.target.value)}
            aria-label="Select map"
          >
            {maps.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
        </label>

        <button className="btn" type="button">
          Save (placeholder)
        </button>
      </div>
    </header>
  );
}

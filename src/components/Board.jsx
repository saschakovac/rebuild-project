export default function Board({ mapName, activeTool, onAddMockItem }) {
  return (
    <section className="board">
      <div className="board__top">
        <div>
          <div className="board__title">{mapName}</div>
          <div className="muted">Active tool: {activeTool}</div>
        </div>

        <button className="btn btn--ghost" type="button" onClick={onAddMockItem}>
          + Add placeholder item
        </button>
      </div>

      <div className="canvas" role="region" aria-label="Strategy board canvas">
        <div className="canvas__hint">
          Board canvas placeholder (later: drag/drop, drawing paths, utility, etc.)
        </div>
      </div>

      <div className="timeline">
        <div className="timeline__label">Timeline (placeholder)</div>
        <div className="timeline__bar">
          <div className="timeline__tick">0:00</div>
          <div className="timeline__tick">0:15</div>
          <div className="timeline__tick">0:30</div>
          <div className="timeline__tick">0:45</div>
        </div>
      </div>
    </section>
  );
}

import ToolButton from "./ToolButton";

const TOOLS = [
  { id: "select", label: "Select", shortcut: "V" },
  { id: "player", label: "Player", shortcut: "P" },
  { id: "path", label: "Path", shortcut: "L" },
  { id: "util", label: "Utility", shortcut: "G" },
  { id: "text", label: "Note", shortcut: "T" },
];

export default function Sidebar({ activeTool, onToolChange, onClear }) {
  return (
    <aside className="sidebar">
      <div className="panel">
        <div className="panel__title">Tools</div>
        <div className="toolGrid">
          {TOOLS.map((t) => (
            <ToolButton
              key={t.id}
              label={t.label}
              shortcut={t.shortcut}
              active={activeTool === t.id}
              onClick={() => onToolChange(t.id)}
            />
          ))}
        </div>
      </div>

      <div className="panel">
        <div className="panel__title">Actions</div>
        <div className="stack">
          <button className="btn btn--ghost" type="button">
            Undo (placeholder)
          </button>
          <button className="btn btn--ghost" type="button">
            Redo (placeholder)
          </button>
          <button className="btn btn--danger" type="button" onClick={onClear}>
            Clear board
          </button>
        </div>
      </div>

      <div className="panel">
        <div className="panel__title">Tips</div>
        <p className="muted">
          This checkpoint focuses on layout + components. Interactions can be
          stubbed.
        </p>
      </div>
    </aside>
  );
}

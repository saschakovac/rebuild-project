export default function ToolButton({ active, label, shortcut, onClick }) {
  return (
    <button
      type="button"
      className={`toolBtn ${active ? "toolBtn--active" : ""}`}
      onClick={onClick}
    >
      <span>{label}</span>
      {shortcut ? <kbd className="kbd">{shortcut}</kbd> : null}
    </button>
  );
}

export default function ItemPanel({ items }) {
  return (
    <aside className="items">
      <div className="panel">
        <div className="panel__title">Board Items</div>
        {items.length === 0 ? (
          <p className="muted">No items yet. Add one to show layout.</p>
        ) : (
          <ul className="itemList">
            {items.map((it) => (
              <li key={it.id} className="item">
                <div className="item__name">{it.name}</div>
                <div className="item__meta muted">{it.type}</div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </aside>
  );
}

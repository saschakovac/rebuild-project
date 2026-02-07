import { useMemo, useState } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Board from "./components/Board";
import ItemPanel from "./components/ItemPanel";
import { MAPS } from "./data/maps";

function makeId() {
  return Math.random().toString(16).slice(2);
}

export default function App() {
  const [mapId, setMapId] = useState(MAPS[0].id);
  const [activeTool, setActiveTool] = useState("select");
  const [items, setItems] = useState([]);

  const mapName = useMemo(() => {
    return MAPS.find((m) => m.id === mapId)?.name ?? "Unknown Map";
  }, [mapId]);

  function addMockItem() {
    const type = activeTool;
    const name =
      type === "player"
        ? "Player token"
        : type === "path"
        ? "Path line"
        : type === "util"
        ? "Utility marker"
        : type === "text"
        ? "Note"
        : "Selection";

    setItems((prev) => [
      ...prev,
      { id: makeId(), type, name: `${name} #${prev.length + 1}` },
    ]);
  }

  function clearBoard() {
    setItems([]);
  }

  return (
    <div className="appShell">
      <Header mapId={mapId} maps={MAPS} onChangeMap={setMapId} />

      <main className="main">
        <Sidebar activeTool={activeTool} onToolChange={setActiveTool} onClear={clearBoard} />
        <Board mapName={mapName} activeTool={activeTool} onAddMockItem={addMockItem} />
        <ItemPanel items={items} />
      </main>

      <footer className="footer muted">
        Layout checkpoint: components + structure + visible UI (no full drawing features required yet).
      </footer>
    </div>
  );
}

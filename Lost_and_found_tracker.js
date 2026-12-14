
import { useState } from "react";

export default function LostFoundTracker() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [type, setType] = useState("Lost");

  const addItem = () => {
    if (!name.trim()) return;

    setItems(prev => [
      ...prev,
      { id: Date.now(), name, type }
    ]);

    setName("");
  };

  return (
    <div>
      <h2>Lost & Found Tracker</h2>

      <input
        placeholder="Item name"
        value={name}
        onChange={e => setName(e.target.value)}
      />

      <select value={type} onChange={e => setType(e.target.value)}>
        <option>Lost</option>
        <option>Found</option>
      </select>

      <button onClick={addItem}>Add Item</button>

      {items.map(item => (
        <p key={item.id}>
          {item.name} — {item.type}
          <button onClick={() =>
            setItems(prev => prev.filter(i => i.id !== item.id))
          }>
            Remove
          </button>
        </p>
      ))}
    </div>
  );
}

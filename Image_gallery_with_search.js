
import { useState } from "react";

const images = [
  { id: 1, name: "Mountain", category: "Nature", url: "https://picsum.photos/id/1018/400/250" },
  { id: 2, name: "Forest", category: "Nature", url: "https://picsum.photos/id/1015/400/250" },
  { id: 3, name: "City", category: "Urban", url: "https://picsum.photos/id/1011/400/250" },
  { id: 4, name: "Building", category: "Urban", url: "https://picsum.photos/id/1031/400/250" },
  { id: 5, name: "Ocean", category: "Nature", url: "https://picsum.photos/id/1016/400/250" }
];

function ImageGallery() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = images.filter(image =>
    image.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === "All" || image.category === category)
  );

  return (
    <div>
      <h2>Image Gallery</h2>

      <input
        placeholder="Search images..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <select value={category} onChange={e => setCategory(e.target.value)}>
        <option>All</option>
        <option>Nature</option>
        <option>Urban</option>
      </select>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        {filtered.map(image => (
          <div key={image.id}>
            <img src={image.url} alt={image.name} width="180" />
            <p>{image.name}</p>
          </div>
        ))}
      </div>

      {filtered.length === 0 && <p>No images found.</p>}
    </div>
  );
}

export default ImageGallery;

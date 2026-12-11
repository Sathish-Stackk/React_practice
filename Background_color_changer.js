
import React, { useState } from "react";

function ColorChanger() {
  const [color, setColor] = useState("white");

  return (
    <div style={{ backgroundColor: color, padding: "30px" }}>
      <h2>Background Color Changer</h2>
      <button onClick={() => setColor("lightblue")}>Blue</button>
      <button onClick={() => setColor("lightgreen")}>Green</button>
      <button onClick={() => setColor("pink")}>Pink</button>
      <button onClick={() => setColor("white")}>Reset</button>
    </div>
  );
}

export default ColorChanger;

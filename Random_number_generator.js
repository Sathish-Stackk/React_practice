
import React, { useState } from "react";

function RandomNumber() {
  const [number, setNumber] = useState(0);

  const generateNumber = () => {
    setNumber(Math.floor(Math.random() * 100) + 1);
  };

  return (
    <div>
      <h2>Random Number Generator</h2>
      <h1>{number}</h1>
      <button onClick={generateNumber}>Generate</button>
    </div>
  );
}

export default RandomNumber;


import { useState } from "react";

export default function CarbonFootprint() {
  const [distance, setDistance] = useState(0);
  const [electricity, setElectricity] = useState(0);
  const [result, setResult] = useState(null);

  const calculate = () => {
    const travelEmission = Number(distance) * 0.21;
    const powerEmission = Number(electricity) * 0.82;

    setResult((travelEmission + powerEmission).toFixed(2));
  };

  return (
    <div>
      <h2>Carbon Footprint Calculator</h2>

      <input type="number" placeholder="Travel distance (km)"
        onChange={(e) => setDistance(e.target.value)} />

      <input type="number" placeholder="Electricity (kWh)"
        onChange={(e) => setElectricity(e.target.value)} />

      <button onClick={calculate}>Calculate</button>

      {result !== null && <h3>{result} kg CO₂ (estimated)</h3>}
    </div>
  );
}

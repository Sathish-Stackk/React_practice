
import React, { useState } from "react";

function TemperatureConverter() {
  const [celsius, setCelsius] = useState("");

  const fahrenheit = celsius === ""
    ? ""
    : (Number(celsius) * 9 / 5 + 32).toFixed(1);

  return (
    <div>
      <h2>Temperature Converter</h2>
      <input
        type="number"
        value={celsius}
        onChange={e => setCelsius(e.target.value)}
        placeholder="Celsius"
      />
      <p>Fahrenheit: {fahrenheit}</p>
    </div>
  );
}

export default TemperatureConverter;

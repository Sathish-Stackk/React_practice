
import { useState } from "react";

export default function DecisionRoulette() {
  const [options, setOptions] = useState("");
  const [winner, setWinner] = useState("");

  const decide = () => {
    const choices = options.split(",")
      .map(item => item.trim())
      .filter(Boolean);

    if (choices.length < 2) {
      setWinner("Enter at least two choices!");
      return;
    }

    const index = Math.floor(Math.random() * choices.length);
    setWinner(choices[index]);
  };

  return (
    <div>
      <h2>Decision Roulette 🎯</h2>

      <input
        placeholder="Pizza, Burger, Biryani..."
        value={options}
        onChange={e => setOptions(e.target.value)}
      />

      <button onClick={decide}>Make My Decision</button>

      <h3>{winner}</h3>
    </div>
  );
}

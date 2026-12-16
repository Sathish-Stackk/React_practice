
import { useState } from "react";

function DenominationCalculator() {
  const [amount, setAmount] = useState("");

  const calculate = () => {
    let remaining = Number(amount);
    const notes = [500, 200, 100, 50, 20, 10, 5, 2, 1];

    return notes.map(note => {
      const count = Math.floor(remaining / note);
      remaining %= note;

      return { note, count };
    });
  };

  const results = amount !== "" &&
    Number.isInteger(Number(amount)) &&
    Number(amount) >= 0
      ? calculate()
      : [];

  return (
    <div>
      <h2>Currency Denomination Calculator</h2>

      <input
        type="number"
        min="0"
        step="1"
        value={amount}
        onChange={e => setAmount(e.target.value)}
        placeholder="Enter amount in ₹"
      />

      {amount !== "" && results.map(item => (
        <p key={item.note}>
          ₹{item.note} × {item.count}
        </p>
      ))}
    </div>
  );
}

export default DenominationCalculator;

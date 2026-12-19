
import { useState } from "react";

function EMICalculator() {
  const [amount, setAmount] = useState(100000);
  const [rate, setRate] = useState(10);
  const [years, setYears] = useState(2);

  const months = years * 12;
  const monthlyRate = rate / 1200;

  const emi = monthlyRate === 0
    ? amount / months
    : amount * monthlyRate *
      Math.pow(1 + monthlyRate, months) /
      (Math.pow(1 + monthlyRate, months) - 1);

  const total = emi * months;

  return (
    <div>
      <h2>Loan EMI Calculator</h2>

      <label>Loan Amount: ₹{amount}</label>
      <input type="range" min="10000" max="1000000"
        step="5000" value={amount}
        onChange={e => setAmount(Number(e.target.value))} />

      <label>Interest Rate: {rate}%</label>
      <input type="range" min="1" max="25"
        value={rate}
        onChange={e => setRate(Number(e.target.value))} />

      <label>Duration: {years} years</label>
      <input type="range" min="1" max="10"
        value={years}
        onChange={e => setYears(Number(e.target.value))} />

      <h3>Monthly EMI: ₹{emi.toFixed(2)}</h3>
      <p>Total Payment: ₹{total.toFixed(2)}</p>
      <p>Total Interest: ₹{(total - amount).toFixed(2)}</p>
    </div>
  );
}

export default EMICalculator;

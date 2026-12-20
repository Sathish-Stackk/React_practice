
import { useState } from "react";

function ExpenseSplitter() {
  const [people, setPeople] = useState(["Sathish", "Rahul", "Kiran"]);
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");

  const addPerson = () => {
    if (name.trim() && !people.includes(name.trim())) {
      setPeople([...people, name.trim()]);
      setName("");
    }
  };

  const total = Number(amount) || 0;
  const share = people.length ? total / people.length : 0;

  return (
    <div>
      <h2>Friends Expense Splitter</h2>

      <input
        placeholder="Friend's name"
        value={name}
        onChange={e => setName(e.target.value)}
      />
      <button onClick={addPerson}>Add Friend</button>

      <input
        type="number"
        min="0"
        placeholder="Total bill amount"
        value={amount}
        onChange={e => setAmount(e.target.value)}
      />

      <h3>Friends ({people.length})</h3>

      {people.map(person => (
        <p key={person}>
          {person} — ₹{share.toFixed(2)}
          <button onClick={() =>
            setPeople(people.filter(p => p !== person))
          }>
            Remove
          </button>
        </p>
      ))}

      <h3>Total Bill: ₹{total.toFixed(2)}</h3>
      <h3>Each Person Pays: ₹{share.toFixed(2)}</h3>
    </div>
  );
}

export default ExpenseSplitter;

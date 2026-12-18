
import { useState } from "react";

function PasswordGenerator() {
  const [length, setLength] = useState(12);
  const [password, setPassword] = useState("");

  const generate = () => {
    const chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%&*";

    const values = new Uint32Array(length);
    crypto.getRandomValues(values);

    const result = Array.from(values)
      .map(value => chars[value % chars.length])
      .join("");

    setPassword(result);
  };

  const copyPassword = async () => {
    if (password) {
      await navigator.clipboard.writeText(password);
      alert("Password copied!");
    }
  };

  return (
    <div>
      <h2>Password Generator</h2>

      <label>Password Length: {length}</label>

      <input
        type="range"
        min="6"
        max="32"
        value={length}
        onChange={e => setLength(Number(e.target.value))}
      />

      <p>{password || "Your password appears here"}</p>

      <button onClick={generate}>Generate</button>
      <button onClick={copyPassword} disabled={!password}>
        Copy
      </button>
    </div>
  );
}

export default PasswordGenerator;

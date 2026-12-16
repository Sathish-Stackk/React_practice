
import { useState } from "react";

function TextAnalytics() {
  const [text, setText] = useState("");

  const words = text.trim()
    ? text.trim().split(/\s+/).length
    : 0;

  const characters = text.length;

  const sentences = text.trim()
    ? text.split(/[.!?]+/).filter(s => s.trim()).length
    : 0;

  const vowels = (text.match(/[aeiou]/gi) || []).length;

  const readingTime = Math.ceil(words / 200);

  return (
    <div>
      <h2>Text Analytics Dashboard</h2>

      <textarea
        rows="6"
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Paste or type your text here..."
      />

      <h3>Live Statistics</h3>

      <p>Words: {words}</p>
      <p>Characters: {characters}</p>
      <p>Sentences: {sentences}</p>
      <p>Vowels: {vowels}</p>
      <p>Estimated Reading Time: {readingTime} min</p>

      <button onClick={() => setText("")}>Clear Text</button>
    </div>
  );
}

export default TextAnalytics;


import { useState } from "react";

function Translator() {
  const [text, setText] = useState("");
  const [translated, setTranslated] = useState("");
  const [loading, setLoading] = useState(false);

  const translate = async () => {
    if (!text.trim()) return;

    setLoading(true);
    setTranslated("");

    try {
      const url =
        `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|te`;

      const response = await fetch(url);
      const data = await response.json();

      setTranslated(data.responseData.translatedText);
    } catch {
      setTranslated("Translation failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>English to Telugu Translator</h2>

      <textarea
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Enter English text..."
      />

      <button onClick={translate} disabled={loading}>
        {loading ? "Translating..." : "Translate"}
      </button>

      <h3>Telugu Translation</h3>
      <p>{translated}</p>
    </div>
  );
}

export default Translator;

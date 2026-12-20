
import { useState } from "react";

function URLShortener() {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const shortenURL = async () => {
    try {
      const parsed = new URL(url);

      if (!["http:", "https:"].includes(parsed.protocol)) {
        throw new Error("Only HTTP and HTTPS URLs are allowed.");
      }

      setLoading(true);
      setError("");
      setShortUrl("");

      const response = await fetch(
        `https://is.gd/create.php?format=json&url=${encodeURIComponent(url)}`
      );

      const data = await response.json();

      if (!response.ok || data.errorcode) {
        throw new Error(data.errormessage || "Unable to shorten URL");
      }

      setShortUrl(data.shorturl);
    } catch (err) {
      setError(err.message || "Invalid URL");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>URL Shortener</h2>

      <input
        type="url"
        value={url}
        onChange={e => setUrl(e.target.value)}
        placeholder="Paste long URL..."
      />

      <button onClick={shortenURL} disabled={loading}>
        {loading ? "Processing..." : "Shorten URL"}
      </button>

      {error && <p>{error}</p>}

      {shortUrl && (
        <div>
          <p>Short URL: <a href={shortUrl}>{shortUrl}</a></p>
          <button onClick={() =>
            navigator.clipboard.writeText(shortUrl)
          }>
            Copy Link
          </button>
        </div>
      )}
    </div>
  );
}

export default URLShortener;

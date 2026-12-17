
import { useState } from "react";
import { marked } from "marked";

function MarkdownEditor() {
  const [markdown, setMarkdown] = useState(
    "# Hello Developer!\n\nWrite **Markdown** here."
  );

  const html = marked.parse(markdown);

  return (
    <div>
      <h2>Markdown Live Editor</h2>

      <div style={{
        display: "flex",
        gap: "15px",
        flexWrap: "wrap"
      }}>
        <textarea
          rows="12"
          value={markdown}
          onChange={e => setMarkdown(e.target.value)}
          placeholder="Write Markdown..."
          style={{ flex: 1, minWidth: "200px" }}
        />

        <div
          style={{
            flex: 1,
            minWidth: "200px",
            border: "1px solid gray",
            padding: "10px"
          }}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
    </div>
  );
}

export default MarkdownEditor;

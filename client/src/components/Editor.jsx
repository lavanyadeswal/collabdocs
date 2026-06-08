import { useState } from "react";

function Editor() {
  const [content, setContent] = useState("");

  return (
    <div style={{ marginTop: "30px" }}>
      <h2>Document Editor</h2>
      <h3>Untitled Document</h3>
      <button onClick={() => alert("Document Saved!")}>
  Save Document
</button>
      <br />
      <br />

      <textarea
        rows="20"
        cols="100"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Start typing here..."
      />

      <p>
        Characters: {content.length}
      </p>
    </div>
  );
}

export default Editor;
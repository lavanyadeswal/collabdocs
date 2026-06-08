import { useState } from "react";
import Navbar from "./components/Navbar";
import DocumentList from "./components/DocumentList";
import Editor from "./components/Editor";

function App() {
  const [selectedDocument, setSelectedDocument] = useState("");

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <Navbar />

      <DocumentList
        selectedDocument={selectedDocument}
        setSelectedDocument={setSelectedDocument}
      />

      <Editor selectedDocument={selectedDocument} />
    </div>
  );
}

export default App;
import { useState } from "react";

function DocumentList({ selectedDocument, setSelectedDocument }) {
  const [documents, setDocuments] = useState([
    "DSA Notes",
    "Operating Systems",
    "DBMS Revision",
    "React Learning",
  ]);

 

  const addDocument = () => {
    const newDoc = prompt("Enter document name:");

    if (newDoc) {
      setDocuments([...documents, newDoc]);
    }
  };

  return (
    <div>
      <button onClick={addDocument}>Create New Document</button>

      <h2>My Documents</h2>

      <ul>
        {documents.map((doc, index) => (
          <li
            key={index}
            onClick={() => setSelectedDocument(doc)}
            style={{ cursor: "pointer", marginBottom: "10px" }}
          >
            {doc}
          </li>
        ))}
      </ul>

      <h3>Selected Document:</h3>
      <p>{selectedDocument}</p>
    </div>
  );
}

export default DocumentList;
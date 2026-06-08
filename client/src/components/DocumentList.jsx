import { useState } from "react";

function DocumentList() {
    const [selectedDoc, setSelectedDoc] = useState("DSA Notes");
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
    <div className="bg-white p-5 rounded-xl shadow-md">
      <button
        onClick={addDocument}
        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
      >
        + Create New Document
      </button>

      <h2 className="text-xl font-semibold mt-5">
  My Documents
</h2>

<p className="text-sm text-gray-500 mb-3">
  {documents.length} documents
</p>
<p className="text-sm text-blue-600 font-medium mb-3">
  Selected: {selectedDoc}
</p>

      <ul className="space-y-2">
       {documents.map((doc, index) => (
  <li
  key={index}
  onClick={() => setSelectedDoc(doc)}
  className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition
    ${
      selectedDoc === doc
        ? "bg-blue-100 border border-blue-400"
        : "bg-gray-100 hover:bg-gray-200"
    }`}
>
  📄
  <span>{doc}</span>
</li>
))}
      </ul>
    </div>
  );
}

export default DocumentList;
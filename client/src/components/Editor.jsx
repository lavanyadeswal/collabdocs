import { useState } from "react";

function Editor() {
  const [content, setContent] = useState("");

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-2xl font-bold">
            Untitled Document
          </h2>
          <p className="text-gray-500">
            Start writing your ideas...
          </p>
        </div>

        <button
          onClick={() => alert("Document Saved!")}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
        >
          Save Document
        </button>
      </div>

      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Start typing here..."
     className="w-full h-[600px] border border-gray-200 rounded-lg p-8 text-lg leading-8 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
      />

     <div className="mt-3 flex justify-between text-sm text-gray-500">
  <span>Characters: {content.length}</span>
  <span>Auto Save: Off</span>
</div>
    </div>
  );
}

export default Editor;
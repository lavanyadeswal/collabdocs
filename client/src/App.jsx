import Navbar from "./components/Navbar";
import DocumentList from "./components/DocumentList";
import Editor from "./components/Editor";

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="max-w-7xl mx-auto p-8 flex gap-8">
        <div className="w-[320px]">
          <DocumentList />
        </div>

        <div className="flex-1">
          <Editor />
        </div>
      </div>
    </div>
  );
}

export default App;
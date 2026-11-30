import { Routes, Route } from "react-router-dom";
import "./App.css";
import Projects from "./pages/projects/Projects.jsx";
import Resume from "./pages/resume/Resume.jsx";

function App() {
  return (
    <div className="app">
      <div className="page-content">
        <Routes>
          <Route path="/" element={<Projects />} />
          <Route path="/resume" element={<Resume />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;

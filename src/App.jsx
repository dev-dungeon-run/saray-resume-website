import { Routes, Route } from "react-router-dom";
import Sketchbook from "./Sketchbook.jsx";

// The portfolio is a single scrolling page. The router stays so old links
// (e.g. #/resume) keep working — Sketchbook scrolls them to the right page.
function App() {
  return (
    <Routes>
      <Route path="*" element={<Sketchbook />} />
    </Routes>
  );
}

export default App;

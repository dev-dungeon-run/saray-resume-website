import { Routes, Route } from "react-router-dom";
import World from "./World.jsx";

// The portfolio is a single scrolling page. The router stays so old links
// (e.g. #/resume) keep working — World scrolls them to the right location.
function App() {
  return (
    <Routes>
      <Route path="*" element={<World />} />
    </Routes>
  );
}

export default App;

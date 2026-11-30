import { Routes, Route } from "react-router-dom";
import Portfolio from "./Portfolio.jsx";

// The portfolio is a single scrolling page. The router stays so old links
// (e.g. #/resume) keep working — Portfolio scrolls them to the right section.
function App() {
  return (
    <Routes>
      <Route path="*" element={<Portfolio />} />
    </Routes>
  );
}

export default App;

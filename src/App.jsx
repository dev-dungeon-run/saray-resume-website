import { Routes, Route } from "react-router-dom";
import ThemeStage from "./themes/ThemeStage.jsx";

// One portfolio, four themes. ThemeStage renders whichever theme is active;
// every theme is a single scrolling page. The router stays so old links
// (e.g. #/resume) keep working — each theme scrolls them to the right section.
function App() {
  return (
    <Routes>
      <Route path="*" element={<ThemeStage />} />
    </Routes>
  );
}

export default App;

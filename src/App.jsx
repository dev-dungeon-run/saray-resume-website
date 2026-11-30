import { Routes, Route } from "react-router-dom";
import ComicBook from "./ComicBook.jsx";

// The portfolio is a single scrolling page. The router stays so old links
// (e.g. #/resume) keep working — ComicBook scrolls them to the right chapter.
function App() {
  return (
    <Routes>
      <Route path="*" element={<ComicBook />} />
    </Routes>
  );
}

export default App;

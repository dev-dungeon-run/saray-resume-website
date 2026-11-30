import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import App from "./App.jsx";

// No global stylesheet here on purpose: each theme brings its own complete
// stylesheet (see src/themes/registry.js and ThemeStage.jsx).
createRoot(document.getElementById("root")).render(
  <HashRouter>
    <App />
  </HashRouter>
);

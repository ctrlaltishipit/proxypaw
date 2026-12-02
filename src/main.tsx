import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./app/App.tsx";
import "./styles/index.css";
import { reloadOnce } from "./app/reloadOnce";

// A tab opened before a deploy asks for code files that are gone: reload once onto the new version.
window.addEventListener("vite:preloadError", (e) => { if (reloadOnce()) e.preventDefault(); });

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);

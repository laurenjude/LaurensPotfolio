import React from "react";
import ReactDOM from "react-dom/client";
import "@fontsource-variable/newsreader/opsz.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./styles.css";
import App from "./App.jsx";

const root = document.getElementById("root");
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// The home page arrives pre-rendered (data-prerendered); other paths start empty.
if (root.hasAttribute("data-prerendered") && window.location.pathname === "/") {
  ReactDOM.hydrateRoot(root, app);
} else {
  root.innerHTML = "";
  ReactDOM.createRoot(root).render(app);
}

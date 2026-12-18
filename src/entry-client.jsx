import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import "@fontsource-variable/inter";
import "./styles/base.css";
import "./styles/mocks.css";
import "./styles/chrome.css";
import "./styles/sections.css";
import "./styles/pages.css";

import App from "./App.jsx";

const root = document.getElementById("root");
const tree = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Prerendered pages hydrate; the dev server (placeholder comment only) renders from scratch.
if (root.firstElementChild) hydrateRoot(root, tree);
else createRoot(root).render(tree);

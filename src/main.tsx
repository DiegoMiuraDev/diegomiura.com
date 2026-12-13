import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// Before App: component CSS modules must come later in the cascade to override globals.
import "./styles/global.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

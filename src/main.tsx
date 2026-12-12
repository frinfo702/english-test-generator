import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/global.css";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// Design feedback toolbar (click an element, leave a note, copy it for the
// agent). Dev only: the dynamic import keeps it out of the production bundle.
if (import.meta.env.DEV) {
  import("agentation").then(({ Agentation }) => {
    const host = document.body.appendChild(document.createElement("div"));
    createRoot(host).render(<Agentation appName="English Test Practice" />);
  });
}

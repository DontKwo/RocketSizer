import React from "react";
import ReactDOM from "react-dom/client";
import { App } from "./App";
import "./theme.css";

document.addEventListener(
  "wheel",
  (event: WheelEvent): void => {
    const active = document.activeElement;
    if (active instanceof HTMLInputElement && active.type === "number" && active === event.target) {
      active.blur();
    }
  },
  { passive: true },
);

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

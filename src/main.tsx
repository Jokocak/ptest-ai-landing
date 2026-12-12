import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/nunito/wght.css";
import "@fontsource-variable/baloo-2/wght.css";
import "lenis/dist/lenis.css";
import "./styles.css";
import Lenis from "lenis";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// Smooth, eased wheel scrolling (the feel of a Mac trackpad) for mouse wheels.
// Touch and keyboard scrolling stay native, and it is off for people who
// ask their system for reduced motion.
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  new Lenis({ autoRaf: true, lerp: 0.06, anchors: true });
}

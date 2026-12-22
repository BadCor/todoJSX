import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./assets/scss/main.scss";
import './i18n.js';
import './practice.js'




// createRoot(document.getElementById("root")).render(<App />);




const root = document.getElementById("root")

if (root) {
    createRoot(root).render(<App />);
}

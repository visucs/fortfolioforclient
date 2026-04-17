import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// Force dark theme — portfolio is dark-only
document.documentElement.classList.add("dark");

createRoot(document.getElementById("root")!).render(<App />);

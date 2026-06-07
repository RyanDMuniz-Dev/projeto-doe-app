
import { createRoot } from "react-dom/client";
import App from "./app/App.tsx";
import "./styles/index.css";
import "../src/app/firebase/config.ts";

createRoot(document.getElementById("root")!).render(<App />);
  
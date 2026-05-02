import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { setBaseUrl } from "@/lib/api-client";
import { getApiBase } from "@/lib/api-base";

setBaseUrl(getApiBase() || null);

createRoot(document.getElementById("root")!).render(<App />);

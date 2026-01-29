import { createRoot } from "react-dom/client";
import { App } from "./app";
import "./base.css";
import "./fonts.css";

const rootContainer = document.getElementById("root") as HTMLElement;

const root = createRoot(rootContainer);

root.render(<App></App>);

import { renderToString } from "react-dom/server";
import App from "./app/App.tsx";
import { jsonLd } from "./app/resume";

export const render = () => ({ html: renderToString(<App />), jsonLd: JSON.stringify(jsonLd) });

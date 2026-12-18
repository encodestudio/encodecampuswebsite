import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App.jsx";

export { allPaths, metaFor } from "./routes.jsx";
export { headTags } from "./lib/seo.js";

/** Render a URL path to an HTML string (used only at build time). */
export function render(url) {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  );
}

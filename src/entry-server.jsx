/*
  Build-time render of the home page to plain HTML (see scripts/prerender.mjs).
  Search engines and AI crawlers that don't run JavaScript then read the full
  page, not an empty <div id="root">. The browser hydrates the same markup.
*/
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import AppRoutes from "./AppRoutes";

export function render(url) {
  return renderToString(
    <StaticRouter location={url}>
      <AppRoutes />
    </StaticRouter>
  );
}

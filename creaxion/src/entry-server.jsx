import { renderToString } from "react-dom/server";
import { StrictMode } from "react";
import App from "./App.jsx";
import { PrivacyPolicy } from "./pages/PrivacyPolicy.jsx";

export function renderPage(page, lang) {
  return renderToString(<StrictMode><App initialLoc={{ page, lang }} privacyComponent={PrivacyPolicy} /></StrictMode>);
}

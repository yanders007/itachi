import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// Analytics Umami : chargé uniquement si configuré, pour éviter une requête
// vers une URL littérale "%VITE_ANALYTICS_ENDPOINT%/umami" hors plateforme.
const analyticsEndpoint = import.meta.env.VITE_ANALYTICS_ENDPOINT as string | undefined;
const analyticsWebsiteId = import.meta.env.VITE_ANALYTICS_WEBSITE_ID as string | undefined;
if (analyticsEndpoint && analyticsWebsiteId) {
  const script = document.createElement("script");
  script.defer = true;
  script.src = `${analyticsEndpoint.replace(/\/$/, "")}/umami`;
  script.dataset.websiteId = analyticsWebsiteId;
  document.body.appendChild(script);
}

createRoot(document.getElementById("root")!).render(<App />);

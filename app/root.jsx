import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration, useLocation } from "react-router";
import { langFromPath } from "./i18n/index.js";
import { DSRouterProvider, TeamProvider } from "./components/layout.jsx";
import "./ds/tokens/tokens.css";
import "./styles/styles.css";
import "./styles/app.css";

export const links = () => [
  { rel: "icon", href: "/assets/crest.svg", type: "image/svg+xml" },
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
  { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Archivo+Black&family=Archivo:wdth,wght@62..125,100..900&display=swap" },
];

export function Layout({ children }) {
  const lang = langFromPath(useLocation().pathname);
  return (
    <html lang={lang}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0a0b24" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <DSRouterProvider>
      <TeamProvider>
        <Outlet />
      </TeamProvider>
    </DSRouterProvider>
  );
}

export function ErrorBoundary({ error }) {
  const status = isRouteErrorResponse(error) ? error.status : 500;
  if (import.meta.env.DEV) console.error(error);
  return (
    <main id="main" className="section">
      <h1 className="t-heading-l">{status === 404 ? "404" : "Error"}</h1>
      <p><a href="/">fcic.cat</a></p>
    </main>
  );
}

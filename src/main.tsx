import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import "./index.css";
import type { ReactNode } from "react";
import App from "./App.tsx";
import WhoIsPage from "./pages/WhoIsPage.tsx";
import { LocaleProvider } from "./i18n/locale.tsx";
import en from "./locales/en.ts";
import ar from "./locales/ar.ts";
import { SeoHead } from "./components/SeoHead.tsx";
import { GtmPageView } from "./components/GtmPageView.tsx";

function LocaleShell({
  locale,
  children,
}: {
  locale: "en" | "ar";
  children?: ReactNode;
}) {
  const messages = locale === "ar" ? ar : en;
  return (
    <LocaleProvider locale={locale} messages={messages}>
      <SeoHead />
      {children ?? <App />}
    </LocaleProvider>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <GtmPageView />
        <Routes>
          <Route path="/" element={<LocaleShell locale="en" />} />
          <Route path="/ar" element={<Navigate to="/ar/" replace />} />
          <Route path="/ar/" element={<LocaleShell locale="ar" />} />
          <Route
            path="/who-is-mohammed-al-adeeb"
            element={<Navigate to="/who-is-mohammed-al-adeeb/" replace />}
          />
          <Route
            path="/who-is-mohammed-al-adeeb/"
            element={
              <LocaleShell locale="en">
                <WhoIsPage />
              </LocaleShell>
            }
          />
          <Route
            path="/ar/who-is-mohammed-al-adeeb"
            element={<Navigate to="/ar/who-is-mohammed-al-adeeb/" replace />}
          />
          <Route
            path="/ar/who-is-mohammed-al-adeeb/"
            element={
              <LocaleShell locale="ar">
                <WhoIsPage />
              </LocaleShell>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>,
);

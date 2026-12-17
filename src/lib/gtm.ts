export const GTM_ID = import.meta.env.VITE_GTM_ID?.trim() ?? "";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function pushToDataLayer(event: Record<string, unknown>): void {
  if (!GTM_ID || typeof window === "undefined") return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push(event);
}

export function trackVirtualPageView(path: string): void {
  pushToDataLayer({
    event: "virtual_pageview",
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
  });
}

import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { GTM_ID, trackVirtualPageView } from "@/lib/gtm";

export function GtmPageView() {
  const { pathname, search } = useLocation();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (!GTM_ID) return;

    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    trackVirtualPageView(pathname + search);
  }, [pathname, search]);

  return null;
}

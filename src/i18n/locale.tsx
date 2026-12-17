import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  type ReactNode,
} from "react";
import type { Messages } from "@/locales/en";
import { homePath, isWhoIsPathname, whoIsPath } from "@/lib/site";

export type Locale = "en" | "ar";
export type { Messages };

const LocaleContext = createContext<{
  locale: Locale;
  messages: Messages;
} | null>(null);

export function LocaleProvider({
  locale,
  messages,
  children,
}: {
  locale: Locale;
  messages: Messages;
  children: ReactNode;
}) {
  const value = useMemo(() => ({ locale, messages }), [locale, messages]);

  useEffect(() => {
    document.documentElement.lang = locale === "ar" ? "ar" : "en";
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [locale]);

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within LocaleProvider");
  return ctx;
}

export function otherLocalePath(
  locale: Locale,
  pathname?: string,
): string {
  const path =
    pathname ??
    (typeof window !== "undefined" ? window.location.pathname : "/");
  if (isWhoIsPathname(path)) {
    return whoIsPath(locale === "en" ? "ar" : "en");
  }
  return homePath(locale === "en" ? "ar" : "en");
}

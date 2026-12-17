import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { otherLocalePath, useLocale } from "@/i18n/locale";
import { homePath } from "@/lib/site";

const WhoIsNavigation = () => {
  const { locale, messages } = useLocale();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const portfolioHome = homePath(locale);
  const contactHref = `${portfolioHome}#contact`;
  const otherLang = otherLocalePath(locale);
  const otherLangLabel =
    locale === "en"
      ? messages.langSwitcher.switchToAr
      : messages.langSwitcher.switchToEn;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-[#050505]/95 backdrop-blur-md border-b border-red-900/20"
          : "bg-transparent"
      }`}
    >
      <div className="section-padding max-w-[1800px] mx-auto">
        <div className="flex items-center justify-between h-20">
          <Link
            to={portfolioHome}
            className="flex items-center gap-3 group"
          >
            <div className="w-10 h-10 bg-red-600 flex items-center justify-center group-hover:glow-red transition-all duration-300">
              <span className="text-white font-bold text-lg font-display">
                MA
              </span>
            </div>
            <span className="text-white font-semibold text-sm sm:text-base font-display locale-uppercase-nav hidden sm:block">
              {messages.nav.logoName}
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link
              to={portfolioHome}
              className="text-gray-400 hover:text-red-500 transition-colors text-sm locale-uppercase-nav"
            >
              {messages.whoIs.nav.portfolio}
            </Link>
            <a
              href={contactHref}
              className="text-gray-400 hover:text-red-500 transition-colors text-sm locale-uppercase-nav"
            >
              {messages.whoIs.nav.contact}
            </a>
            <Link
              to={otherLang}
              hrefLang={locale === "en" ? "ar" : "en"}
              className="text-gray-400 hover:text-red-500 transition-colors text-sm locale-uppercase-nav border border-red-900/40 px-3 py-1"
            >
              {otherLangLabel}
            </Link>
          </div>

          <button
            type="button"
            className="md:hidden text-white p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {isMobileMenuOpen ? (
        <div className="md:hidden bg-[#050505]/98 border-t border-red-900/20 py-6 section-padding">
          <div className="flex flex-col gap-4">
            <Link
              to={portfolioHome}
              className="text-gray-300 hover:text-red-500 text-lg"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {messages.whoIs.nav.portfolio}
            </Link>
            <a
              href={contactHref}
              className="text-gray-300 hover:text-red-500 text-lg"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {messages.whoIs.nav.contact}
            </a>
            <Link
              to={otherLang}
              className="text-gray-300 hover:text-red-500 text-lg"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {otherLangLabel}
            </Link>
          </div>
        </div>
      ) : null}
    </nav>
  );
};

export default WhoIsNavigation;

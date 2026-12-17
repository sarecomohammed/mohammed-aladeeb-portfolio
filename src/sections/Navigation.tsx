import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { otherLocalePath, useLocale } from "@/i18n/locale";
import { whoIsPath } from "@/lib/site";

const Navigation = () => {
  const { locale, messages } = useLocale();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  const navLinks = useMemo(
    () =>
      [
        { href: "#hero", label: messages.nav.home },
        { href: "#weps", label: messages.nav.weps },
        { href: "#architecture", label: messages.nav.architecture },
        { href: "#projects", label: messages.nav.projects },
        { href: "#experience", label: messages.nav.experience },
        { href: "#capabilities", label: messages.nav.capabilities },
        { href: "#contact", label: messages.nav.contact },
      ] as const,
    [messages.nav],
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);

      const sections = navLinks.map((link) => link.href.slice(1));
      for (const section of [...sections].reverse()) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 200) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [navLinks]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  const whoIsTo = whoIsPath(locale);
  const otherLang = otherLocalePath(locale);
  const otherLangLabel =
    locale === "en"
      ? messages.langSwitcher.switchToAr
      : messages.langSwitcher.switchToEn;

  return (
    <>
      <nav
        className={`fixed start-0 end-0 top-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "border-b border-white/10 bg-canvas/90 backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <div className="section-padding mx-auto max-w-[1800px]">
          <div className="flex h-20 items-center justify-between">
            <a
              href="#hero"
              onClick={(e) => handleNavClick(e, "#hero")}
              className="group flex items-center gap-3"
            >
              <div className="flex h-10 w-10 items-center justify-center bg-arch transition group-hover:bg-arch-hover">
                <span className="font-display text-lg font-bold text-white">
                  MA
                </span>
              </div>
              <span
                className={`hidden font-display text-lg text-ink transition-opacity duration-300 sm:block ${
                  isScrolled ? "opacity-100" : "opacity-0"
                }`}
              >
                {messages.nav.logoName}
              </span>
            </a>

            <div className="hidden items-center gap-5 xl:flex">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative text-sm locale-uppercase-nav transition-colors duration-300 ${
                    activeSection === link.href.slice(1)
                      ? "text-arch"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {link.label}
                  {activeSection === link.href.slice(1) && (
                    <span className="absolute -bottom-1 start-0 h-0.5 w-full bg-arch" />
                  )}
                </a>
              ))}
              <Link
                to={whoIsTo}
                className="text-sm text-ink-muted transition-colors hover:text-ink locale-uppercase-nav"
              >
                {messages.nav.whoIs}
              </Link>
              <Link
                to={otherLang}
                hrefLang={locale === "en" ? "ar" : "en"}
                className="border border-white/15 px-3 py-2 text-sm text-ink-secondary transition hover:border-cyan/50 hover:text-ink locale-uppercase-nav"
              >
                {otherLangLabel}
              </Link>
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, "#contact")}
                className="btn-primary px-5 py-2.5 text-sm"
              >
                {messages.nav.hireMe}
              </a>
            </div>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="flex h-10 w-10 items-center justify-center border border-white/15 text-ink xl:hidden"
              aria-expanded={isMobileMenuOpen}
              aria-label="Menu"
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-40 xl:hidden transition-all duration-500 ${
          isMobileMenuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <div
          role="presentation"
          className="absolute inset-0 bg-canvas/90 backdrop-blur-md"
          onClick={() => setIsMobileMenuOpen(false)}
        />
        <div
          className={`absolute start-0 end-0 top-20 border-b border-white/10 bg-section transition-transform duration-500 ${
            isMobileMenuOpen ? "translate-y-0" : "-translate-y-full"
          }`}
        >
          <div className="section-padding space-y-5 py-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`block font-display text-2xl transition-colors ${
                  activeSection === link.href.slice(1)
                    ? "text-arch"
                    : "text-ink hover:text-arch"
                }`}
              >
                {link.label}
              </a>
            ))}
            <Link
              to={whoIsTo}
              className="block font-display text-2xl text-ink hover:text-arch"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {messages.nav.whoIs}
            </Link>
            <Link
              to={otherLang}
              hrefLang={locale === "en" ? "ar" : "en"}
              className="block border-t border-white/10 pt-5 text-lg text-ink-secondary"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {otherLangLabel}
            </Link>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="btn-primary mt-4 block text-center"
            >
              {messages.nav.hireMe}
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navigation;

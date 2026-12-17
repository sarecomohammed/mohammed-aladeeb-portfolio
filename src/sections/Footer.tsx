import { ArrowUp, Github, Linkedin } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { otherLocalePath, useLocale } from "@/i18n/locale";
import { homePath, isWhoIsPathname, whoIsPath } from "@/lib/site";
import { SOCIAL_LINKS } from "@/lib/social";

type FooterProps = {
  variant?: "home" | "whoIs";
};

const Footer = ({ variant }: FooterProps) => {
  const { locale, messages } = useLocale();
  const { pathname } = useLocation();
  const isWhoIs =
    variant === "whoIs" || (variant === undefined && isWhoIsPathname(pathname));

  const portfolioHome = homePath(locale);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const other = otherLocalePath(locale, pathname);
  const otherLabel =
    locale === "en"
      ? messages.langSwitcher.switchToAr
      : messages.langSwitcher.switchToEn;

  const navHref = (hash: string) =>
    isWhoIs ? `${portfolioHome}${hash}` : hash;

  return (
    <footer className="relative z-10 w-full border-t border-white/10 bg-section py-12">
      <div className="section-padding mx-auto max-w-[1800px]">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center bg-arch">
              <span className="font-display text-xl font-bold text-white">
                MA
              </span>
            </div>
            <div>
              <p className="font-display text-lg font-semibold text-ink">
                {messages.nav.logoName}
              </p>
              <p className="text-sm text-ink-muted">{messages.footer.role}</p>
            </div>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-5">
            <a
              href={navHref("#hero")}
              className="text-sm text-ink-secondary transition hover:text-arch locale-uppercase-nav"
            >
              {messages.nav.home}
            </a>
            <a
              href={navHref("#weps")}
              className="text-sm text-ink-secondary transition hover:text-arch locale-uppercase-nav"
            >
              {messages.nav.weps}
            </a>
            {!isWhoIs ? (
              <Link
                to={whoIsPath(locale)}
                className="text-sm text-ink-secondary transition hover:text-arch locale-uppercase-nav"
              >
                {messages.footer.whoIsLink}
              </Link>
            ) : null}
            <a
              href={navHref("#experience")}
              className="text-sm text-ink-secondary transition hover:text-arch locale-uppercase-nav"
            >
              {messages.nav.experience}
            </a>
            <a
              href={navHref("#capabilities")}
              className="text-sm text-ink-secondary transition hover:text-arch locale-uppercase-nav"
            >
              {messages.nav.capabilities}
            </a>
            <a
              href={navHref("#contact")}
              className="text-sm text-ink-secondary transition hover:text-arch locale-uppercase-nav"
            >
              {messages.nav.contact}
            </a>
            <Link
              to={other}
              hrefLang={locale === "en" ? "ar" : "en"}
              className="border border-white/15 px-3 py-1 text-sm text-ink-secondary transition hover:text-arch locale-uppercase-nav"
            >
              {otherLabel}
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={SOCIAL_LINKS.linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center border border-white/10 text-ink-secondary transition hover:border-arch hover:text-arch"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={SOCIAL_LINKS.github.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center border border-white/10 text-ink-secondary transition hover:border-cyan hover:text-cyan"
              aria-label="GitHub"
            >
              <Github className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="my-8 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-ink-muted">
            © {new Date().getFullYear()} {messages.seo.personName}.{" "}
            {messages.footer.rights}
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-ink-secondary transition hover:text-arch"
          >
            <span className="text-sm locale-uppercase-nav">
              {messages.footer.backToTop}
            </span>
            <div className="flex h-8 w-8 items-center justify-center border border-white/10 transition group-hover:border-arch">
              <ArrowUp className="h-4 w-4 transition group-hover:-translate-y-0.5" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

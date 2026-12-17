import { ArrowUp, Github, Linkedin, Twitter } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { otherLocalePath, useLocale } from '@/i18n/locale';
import { homePath, isWhoIsPathname, whoIsPath } from '@/lib/site';

type FooterProps = {
  variant?: 'home' | 'whoIs';
};

const Footer = ({ variant }: FooterProps) => {
  const { locale, messages } = useLocale();
  const { pathname } = useLocation();
  const isWhoIs =
    variant === 'whoIs' || (variant === undefined && isWhoIsPathname(pathname));

  const portfolioHome = homePath(locale);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const other = otherLocalePath(locale, pathname);
  const otherLabel =
    locale === 'en'
      ? messages.langSwitcher.switchToAr
      : messages.langSwitcher.switchToEn;

  const navHref = (hash: string) =>
    isWhoIs ? `${portfolioHome}${hash}` : hash;

  return (
    <footer className="relative w-full py-12 bg-[#0a0a0a] border-t border-red-900/20">
      <div className="section-padding max-w-[1800px] mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-red-600 flex items-center justify-center">
              <span className="text-white font-bold text-xl font-display">
                MA
              </span>
            </div>
            <div>
              <p className="text-white font-semibold font-display text-lg">
                {messages.nav.logoName}
              </p>
              <p className="text-gray-500 text-sm">{messages.footer.role}</p>
            </div>
          </div>

          <nav className="flex flex-wrap justify-center gap-6 items-center">
            <a
              href={navHref('#hero')}
              className="text-gray-400 hover:text-red-500 transition-colors text-sm locale-uppercase-nav"
            >
              {messages.nav.home}
            </a>
            <a
              href={navHref('#about')}
              className="text-gray-400 hover:text-red-500 transition-colors text-sm locale-uppercase-nav"
            >
              {messages.nav.about}
            </a>
            {!isWhoIs ? (
              <Link
                to={whoIsPath(locale)}
                className="text-gray-400 hover:text-red-500 transition-colors text-sm locale-uppercase-nav"
              >
                {messages.footer.whoIsLink}
              </Link>
            ) : null}
            <a
              href={navHref('#experience')}
              className="text-gray-400 hover:text-red-500 transition-colors text-sm locale-uppercase-nav"
            >
              {messages.nav.experience}
            </a>
            <a
              href={navHref('#skills')}
              className="text-gray-400 hover:text-red-500 transition-colors text-sm locale-uppercase-nav"
            >
              {messages.nav.skills}
            </a>
            <a
              href={navHref('#contact')}
              className="text-gray-400 hover:text-red-500 transition-colors text-sm locale-uppercase-nav"
            >
              {messages.nav.contact}
            </a>
            <Link
              to={other}
              hrefLang={locale === 'en' ? 'ar' : 'en'}
              className="text-gray-400 hover:text-red-500 transition-colors text-sm locale-uppercase-nav border border-red-900/40 px-3 py-1"
            >
              {otherLabel}
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <a
              href="https://linkedin.com/in/maladeeb"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 border border-gray-800 flex items-center justify-center text-gray-400 hover:text-red-500 hover:border-red-600 transition-all duration-300"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="https://github.com/mohammedabuain"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 border border-gray-800 flex items-center justify-center text-gray-400 hover:text-red-500 hover:border-red-600 transition-all duration-300"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://twitter.com/maladeeb"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 border border-gray-800 flex items-center justify-center text-gray-400 hover:text-red-500 hover:border-red-600 transition-all duration-300"
            >
              <Twitter className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="w-full h-px bg-gradient-to-r from-transparent via-red-900/30 to-transparent my-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} {messages.seo.personName}. {messages.footer.rights}
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-2 text-gray-400 hover:text-red-500 transition-colors group"
          >
            <span className="text-sm locale-uppercase-nav">
              {messages.footer.backToTop}
            </span>
            <div className="w-8 h-8 border border-gray-800 flex items-center justify-center group-hover:border-red-600 transition-all duration-300">
              <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

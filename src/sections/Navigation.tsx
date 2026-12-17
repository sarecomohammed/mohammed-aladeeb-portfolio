import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { otherLocalePath, useLocale } from '@/i18n/locale';
import { whoIsPath } from '@/lib/site';

const Navigation = () => {
  const { locale, messages } = useLocale();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const navLinks = useMemo(
    () =>
      [
        { href: '#hero', label: messages.nav.home },
        { href: '#about', label: messages.nav.about },
        { href: '#experience', label: messages.nav.experience },
        { href: '#skills', label: messages.nav.skills },
        { href: '#contact', label: messages.nav.contact },
      ] as const,
    [messages.nav],
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);

      const sections = navLinks.map((link) => link.href.slice(1));
      for (const section of sections.reverse()) {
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

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [navLinks]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const whoIsTo = whoIsPath(locale);
  const otherLang = otherLocalePath(locale);
  const otherLangLabel =
    locale === 'en'
      ? messages.langSwitcher.switchToAr
      : messages.langSwitcher.switchToEn;

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#050505]/95 backdrop-blur-md border-b border-red-900/20'
            : 'bg-transparent'
        }`}
      >
        <div className="section-padding max-w-[1800px] mx-auto">
          <div className="flex items-center justify-between h-20">
            <a
              href="#hero"
              onClick={(e) => handleNavClick(e, '#hero')}
              className="flex items-center gap-3 group"
            >
              <div className="w-10 h-10 bg-red-600 flex items-center justify-center group-hover:glow-red transition-all duration-300">
                <span className="text-white font-bold text-lg font-display">
                  MA
                </span>
              </div>
              <span
                className={`hidden sm:block text-white font-display text-lg transition-opacity duration-300 ${
                  isScrolled ? 'opacity-100' : 'opacity-0'
                }`}
              >
                {messages.nav.logoName}
              </span>
            </a>

            <div className="hidden lg:flex items-center gap-6 xl:gap-8">
              {navLinks.map((link) => (
                <span key={link.href} className="contents">
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`relative text-sm locale-uppercase-nav transition-colors duration-300 ${
                      activeSection === link.href.slice(1)
                        ? 'text-red-500'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    {link.label}
                    {activeSection === link.href.slice(1) && (
                      <span className="absolute -bottom-1 start-0 w-full h-0.5 bg-red-600" />
                    )}
                  </a>
                  {link.href === '#about' ? (
                    <Link
                      to={whoIsTo}
                      className="relative text-sm locale-uppercase-nav text-gray-400 hover:text-white transition-colors duration-300 whitespace-nowrap"
                    >
                      {messages.nav.whoIs}
                    </Link>
                  ) : null}
                </span>
              ))}
              <Link
                to={otherLang}
                hrefLang={locale === 'en' ? 'ar' : 'en'}
                className="text-sm locale-uppercase-nav text-gray-400 hover:text-white border border-red-900/40 px-3 py-2 hover:border-red-600/60 transition-colors"
              >
                {otherLangLabel}
              </Link>
            </div>

            <div className="hidden lg:flex items-center gap-4">
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="btn-primary text-sm py-3 px-6"
              >
                {messages.nav.hireMe}
              </a>
            </div>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden w-10 h-10 border border-red-600/50 flex items-center justify-center text-white hover:bg-red-600/20 transition-all duration-300"
              aria-expanded={isMobileMenuOpen}
              aria-label="Menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${
          isMobileMenuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          role="presentation"
          className="absolute inset-0 bg-black/90 backdrop-blur-md"
          onClick={() => setIsMobileMenuOpen(false)}
        />

        <div
          className={`absolute top-20 left-0 right-0 bg-[#0a0a0a] border-b border-red-900/30 transition-transform duration-500 ${
            isMobileMenuOpen ? 'translate-y-0' : '-translate-y-full'
          }`}
        >
          <div className="section-padding py-8 space-y-6">
            {navLinks.map((link, index) => (
              <span key={link.href} className="contents">
                <a
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`block text-2xl font-display transition-colors duration-300 ${
                    activeSection === link.href.slice(1)
                      ? 'text-red-500'
                      : 'text-white hover:text-red-500'
                  }`}
                  style={{
                    animationDelay: `${index * 0.1}s`,
                  }}
                >
                  {link.label}
                </a>
                {link.href === '#about' ? (
                  <Link
                    to={whoIsTo}
                    className="block text-2xl font-display text-white hover:text-red-500 transition-colors duration-300 whitespace-nowrap"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {messages.nav.whoIs}
                  </Link>
                ) : null}
              </span>
            ))}

            <Link
              to={otherLang}
              hrefLang={locale === 'en' ? 'ar' : 'en'}
              className="block text-lg text-gray-300 hover:text-white border-t border-red-900/30 mt-4 pt-6"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {otherLangLabel}
            </Link>

            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="btn-primary block text-center mt-8"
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

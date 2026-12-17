import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Bot,
  Code2,
  Megaphone,
  Package,
  Sparkles,
  Workflow,
} from "lucide-react";
import WhoIsNavigation from "@/components/WhoIsNavigation";
import Footer from "@/sections/Footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { renderHighlighted } from "@/lib/highlightText";
import { homePath } from "@/lib/site";
import { useLocale } from "@/i18n/locale";

gsap.registerPlugin(ScrollTrigger);

const expertiseIcons = [
  Code2,
  Workflow,
  Bot,
  Megaphone,
  Package,
  Sparkles,
] as const;

const WhoIsPage = () => {
  const { locale, messages } = useLocale();
  const { whoIs } = messages;
  const heroRef = useRef<HTMLElement>(null);
  const articleRef = useRef<HTMLElement>(null);
  const portfolioHome = homePath(locale);
  const contactHref = `${portfolioHome}#contact`;

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      gsap.set(".whois-fade", { clearProps: "all", opacity: 1, y: 0 });
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".whois-fade",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.12,
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        },
      );
    }, heroRef);
    ScrollTrigger.refresh();
    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [locale]);

  const paragraphBlocks: {
    key: keyof typeof whoIs.paragraphs;
    section: string;
    showHeading: boolean;
  }[] = (() => {
    const blocks = [
      { key: "p1" as const, section: whoIs.sections.journey },
      { key: "p2" as const, section: whoIs.sections.journey },
      { key: "p3" as const, section: whoIs.sections.career },
      { key: "p4" as const, section: whoIs.sections.technology },
      { key: "p5" as const, section: whoIs.sections.learning },
      { key: "p6" as const, section: whoIs.sections.vision },
      { key: "p7" as const, section: whoIs.sections.vision },
    ];
    let prev = "";
    return blocks.map((b) => {
      const showHeading = b.section !== prev;
      prev = b.section;
      return { ...b, showHeading };
    });
  })();

  return (
    <div className="relative min-h-screen bg-[#050505] text-[#f5f5f5] overflow-x-hidden">
      <WhoIsNavigation />

      <main className="relative z-10 pt-28 pb-16">
        <section
          ref={heroRef}
          className="section-padding max-w-[1800px] mx-auto pb-16 lg:pb-24"
        >
          <nav
            aria-label="Breadcrumb"
            className="whois-fade text-sm text-gray-500 mb-8 flex flex-wrap gap-2 items-center"
          >
            <Link
              to={portfolioHome}
              className="hover:text-red-500 transition-colors"
            >
              {whoIs.breadcrumb.home}
            </Link>
            <span className="text-gray-600">/</span>
            <span className="text-gray-400">{whoIs.breadcrumb.current}</span>
          </nav>

          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6 whois-fade">
              <span className="inline-block px-4 py-1.5 bg-red-950/40 border border-red-600/30 text-red-400 text-sm">
                {whoIs.hero.badge}
              </span>
              <h1 className="heading-xl text-white leading-tight">
                {whoIs.hero.h1}
              </h1>
              <p className="text-xl text-gray-400">{whoIs.hero.subtitle}</p>
            </div>

            <div className="lg:col-span-5 flex justify-center whois-fade">
              <div className="relative">
                <div className="absolute -inset-4 bg-red-600/20 blur-2xl" />
                <img
                  src="/profile.png"
                  alt={whoIs.hero.imageAlt}
                  width={400}
                  height={400}
                  className="relative w-64 h-64 sm:w-80 sm:h-80 object-cover border-2 border-red-600/50"
                />
              </div>
            </div>
          </div>
        </section>

        <article
          ref={articleRef}
          className="section-padding max-w-[900px] mx-auto space-y-10"
        >
          {paragraphBlocks.map(({ key, section, showHeading }) => {
            const text = whoIs.paragraphs[key];
            return (
              <div key={key} className="whois-fade space-y-4">
                {showHeading ? (
                  <h2 className="text-2xl sm:text-3xl font-display text-white border-s-4 border-red-600 ps-4">
                    {section}
                  </h2>
                ) : null}
                <p className="text-lg text-gray-300 leading-relaxed">
                  {renderHighlighted(text, whoIs.highlights)}
                </p>
              </div>
            );
          })}

          <blockquote className="whois-fade card-dark p-8 lg:p-10 border-red-600/30">
            <p className="text-xl text-gray-200 leading-relaxed italic">
              &ldquo;{whoIs.visionQuote}&rdquo;
            </p>
            <footer className="mt-4 text-red-500 font-semibold">
              — {messages.seo.personName}
            </footer>
          </blockquote>
        </article>

        <section className="section-padding max-w-[1800px] mx-auto py-16 lg:py-24">
          <h2 className="whois-fade heading-lg text-white mb-12 text-center">
            {whoIs.sections.expertise}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whoIs.expertise.map((item, index) => {
              const Icon = expertiseIcons[index] ?? Sparkles;
              return (
                <div
                  key={item.title}
                  className="whois-fade card-dark p-6 lg:p-8 group hover:border-red-600/50 transition-all duration-300"
                >
                  <Icon className="w-10 h-10 text-red-600 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-xl font-semibold text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="section-padding max-w-[900px] mx-auto py-16">
          <h2 className="whois-fade heading-lg text-white mb-8">
            {whoIs.sections.faq}
          </h2>
          <Accordion type="single" collapsible className="whois-fade w-full">
            {whoIs.faq.map((item, index) => (
              <AccordionItem
                key={index}
                value={`faq-${index}`}
                className="border-red-900/30"
              >
                <AccordionTrigger className="text-left text-white hover:text-red-500 hover:no-underline py-5">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-400 leading-relaxed pb-5">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        <section className="section-padding max-w-[900px] mx-auto pb-24">
          <div className="whois-fade flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to={portfolioHome}
              className="px-8 py-4 bg-red-600 text-white font-semibold text-center hover:bg-red-700 transition-colors locale-uppercase-nav"
            >
              {whoIs.cta.portfolio}
            </Link>
            <a
              href={contactHref}
              className="px-8 py-4 border border-red-600/50 text-red-400 font-semibold text-center hover:bg-red-950/30 transition-colors locale-uppercase-nav"
            >
              {whoIs.cta.contact}
            </a>
          </div>
        </section>
      </main>

      <Footer variant="whoIs" />

      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-red-950/5 via-transparent to-red-950/5" />
      </div>
    </div>
  );
};

export default WhoIsPage;

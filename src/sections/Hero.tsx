import { useEffect, useRef } from "react";
import { ArrowDown, Github, Linkedin } from "lucide-react";
import { useLocale } from "@/i18n/locale";
import { useRegisterSection } from "@/context/SceneProgressContext";
import { SOCIAL_LINKS } from "@/lib/social";
import { gsap, prefersReducedMotion } from "@/lib/gsapSafe";

const Hero = () => {
  const { locale, messages } = useLocale();
  const register = useRegisterSection("hero");
  const sectionRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const setRefs = (el: HTMLElement | null) => {
    sectionRef.current = el;
    register(el);
  };

  useEffect(() => {
    if (!contentRef.current) return;
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current?.querySelectorAll("[data-reveal]") || [],
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
        },
      );
    }, contentRef);

    return () => ctx.revert();
  }, [locale]);

  const { hero } = messages;

  return (
    <section
      ref={setRefs}
      id="hero"
      className="relative z-10 flex min-h-screen w-full items-center overflow-hidden"
    >
      <div className="section-padding relative w-full py-28 lg:py-32">
        <div className="mx-auto grid max-w-[1800px] items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="order-1 flex justify-center lg:order-2 lg:col-span-6 xl:col-span-7 lg:justify-end">
            <div className="relative w-[200px] sm:w-[260px] md:w-[300px] lg:w-[340px]">
              <div className="glass-panel relative overflow-hidden rounded-2xl p-2">
                <div className="relative overflow-hidden rounded-xl bg-section">
                  <img
                    src="/profile.png"
                    alt={hero.imageAlt}
                    className="h-auto w-full object-cover"
                    width={450}
                    height={560}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas via-transparent to-transparent opacity-70" />
                </div>
              </div>
              <div className="absolute -inset-3 -z-10 rounded-3xl border border-cyan/20" />
              <div className="absolute -inset-6 -z-20 rounded-[2rem] border border-arch/15 animate-pulse-glow" />
            </div>
          </div>

          <div
            ref={contentRef}
            className="relative order-2 lg:order-1 lg:col-span-6 xl:col-span-5"
          >
            <div className="pointer-events-none absolute inset-0 -inset-x-6 text-scrim lg:hidden" />
            <p
              data-reveal
              className="tech-label mb-4 text-accent-cyan"
            >
              {hero.tagline}
            </p>
            <h1
              data-reveal
              className="heading-xl text-ink"
              lang={locale === "ar" ? "ar" : "en"}
            >
              <span className="block">{hero.nameLine1}</span>
              <span className="block text-arch">{hero.nameLine2}</span>
            </h1>
            <p
              data-reveal
              className="mt-5 text-xl font-medium text-accent-cyan sm:text-2xl"
            >
              {hero.subtitle}
            </p>
            <p data-reveal className="text-body mt-6 max-w-xl">
              {hero.description}
            </p>

            <div data-reveal className="mt-8 flex flex-wrap gap-3">
              {hero.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="glass-panel rounded-xl px-4 py-3"
                >
                  <p className="ltr-metric font-display text-xl text-ink sm:text-2xl">
                    {stat.value}
                  </p>
                  <p className="text-sm text-ink-muted">{stat.label}</p>
                </div>
              ))}
            </div>

            <div data-reveal className="mt-8 flex flex-wrap gap-4">
              <a href="#projects" className="btn-primary">
                {hero.exploreWork}
                <ArrowDown className="h-4 w-4" />
              </a>
              <a href="#contact" className="btn-secondary">
                {hero.getInTouch}
              </a>
            </div>

            <div data-reveal className="mt-8 flex gap-3">
              <a
                href={SOCIAL_LINKS.linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 text-ink-secondary transition hover:border-arch hover:text-arch"
                aria-label={SOCIAL_LINKS.linkedin.label}
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href={SOCIAL_LINKS.github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 text-ink-secondary transition hover:border-cyan hover:text-cyan"
                aria-label={SOCIAL_LINKS.github.label}
              >
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

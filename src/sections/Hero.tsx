import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowDown, Linkedin, Github, Twitter } from 'lucide-react';
import { useLocale } from '@/i18n/locale';

const Hero = () => {
  const { locale, messages } = useLocale();
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const socialsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        titleRef.current,
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
      );

      tl.fromTo(
        subtitleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6 },
        '-=0.4',
      );

      tl.fromTo(
        descRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6 },
        '-=0.3',
      );

      tl.fromTo(
        imageRef.current,
        { x: locale === 'ar' ? -100 : 100, opacity: 0, scale: 0.9 },
        { x: 0, opacity: 1, scale: 1, duration: 0.8 },
        '-=0.6',
      );

      tl.fromTo(
        ctaRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5 },
        '-=0.3',
      );

      tl.fromTo(
        socialsRef.current?.children || [],
        { opacity: 0, x: locale === 'ar' ? 20 : -20 },
        { opacity: 1, x: 0, duration: 0.4, stagger: 0.1 },
        '-=0.2',
      );

      gsap.to('.glow-pulse', {
        boxShadow:
          '0 0 40px rgba(255, 0, 0, 0.5), 0 0 80px rgba(255, 0, 0, 0.3)',
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut',
      });
    }, heroRef);

    return () => ctx.revert();
  }, [locale]);

  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const { hero } = messages;

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen w-full flex items-center overflow-hidden bg-[#050505]"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-red-900/10 via-transparent to-red-950/5" />

      <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-red-600/20 to-transparent" />
      <div className="absolute top-0 right-1/3 w-px h-full bg-gradient-to-b from-transparent via-red-600/10 to-transparent" />

      <div className="relative z-10 w-full section-padding py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center max-w-[1800px] mx-auto">
          <div className="order-2 lg:order-1 space-y-8">
            <h1
              ref={titleRef}
              className="heading-xl text-white leading-none"
              lang={locale === "ar" ? "ar" : "en"}
            >
              <span className="block">{hero.nameLine1}</span>
              <span className="block text-red-600 glow-red-text">
                {hero.nameLine2}
              </span>
            </h1>

            <p
              ref={subtitleRef}
              className="hero-subtitle text-xl sm:text-2xl md:text-3xl text-red-500 font-light tracking-widest"
            >
              {hero.subtitle}
            </p>

            <p
              ref={descRef}
              className="text-body text-gray-400 max-w-lg leading-relaxed"
            >
              {hero.description}
            </p>

            <div ref={ctaRef} className="flex flex-wrap gap-4 pt-4">
              <button
                type="button"
                onClick={scrollToAbout}
                className="btn-primary flex items-center gap-2 group"
              >
                {hero.exploreWork}
                <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
              </button>
              <a href="#contact" className="btn-secondary">
                {hero.getInTouch}
              </a>
            </div>

            <div ref={socialsRef} className="flex gap-4 pt-6">
              <a
                href="https://linkedin.com/in/maladeeb"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 border border-red-600/50 flex items-center justify-center text-gray-400 hover:text-red-500 hover:border-red-500 hover:glow-red transition-all duration-300"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://github.com/mohammedabuain"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 border border-red-600/50 flex items-center justify-center text-gray-400 hover:text-red-500 hover:border-red-500 hover:glow-red transition-all duration-300"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com/maladeeb"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 border border-red-600/50 flex items-center justify-center text-gray-400 hover:text-red-500 hover:border-red-500 hover:glow-red transition-all duration-300"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div ref={imageRef} className="relative glow-pulse">
              <div className="relative w-[280px] sm:w-[350px] md:w-[400px] lg:w-[450px]">
                <div className="absolute -inset-4 border-2 border-red-600/30 translate-x-4 translate-y-4 rtl:-translate-x-4 rtl:translate-x-0" />

                <div className="relative overflow-hidden bg-[#0a0a0a]">
                  <img
                    src="/profile.png"
                    alt={hero.imageAlt}
                    className="w-full h-auto object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-60" />
                  <div className="absolute inset-0 bg-gradient-to-r from-red-600/10 via-transparent to-transparent rtl:bg-gradient-to-l" />
                </div>

                <div className="absolute -top-2 -left-2 w-8 h-8 border-t-2 border-l-2 border-red-600 rtl:left-auto rtl:right-[-0.5rem] rtl:border-l-0 rtl:border-r-2 rtl:border-t-2 rtl:border-red-600" />
                <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-2 border-r-2 border-red-600 rtl:right-auto rtl:left-[-0.5rem] rtl:border-r-0 rtl:border-l-2 rtl:border-b-2 rtl:border-red-600" />
              </div>

              <div className="hero-years-badge absolute -bottom-6 -left-6 rtl:left-auto rtl:right-[-1.5rem] bg-red-600 text-white px-6 py-3 font-bold tracking-wider">
                {hero.yearsBadge}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#050505] to-transparent" />
    </section>
  );
};

export default Hero;

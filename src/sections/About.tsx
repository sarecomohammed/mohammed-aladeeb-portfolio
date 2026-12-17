import { Fragment, useEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Briefcase, GraduationCap, Users } from 'lucide-react';
import { useLocale } from '@/i18n/locale';
import { whoIsPath } from '@/lib/site';

gsap.registerPlugin(ScrollTrigger);

function highlightText(
  text: string,
  highlights: { match: string; className: string }[],
) {
  const parts: { text: string; className?: string }[] = [{ text }];
  for (const { match, className } of highlights) {
    const next: typeof parts = [];
    for (const part of parts) {
      if (part.className) {
        next.push(part);
        continue;
      }
      const segments = part.text.split(match);
      for (let i = 0; i < segments.length; i++) {
        next.push({ text: segments[i] });
        if (i < segments.length - 1) {
          next.push({ text: match, className });
        }
      }
    }
    parts.length = 0;
    parts.push(...next);
  }
  return parts.filter((p) => p.text.length > 0);
}

const About = () => {
  const { locale, messages } = useLocale();
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  const stats = useMemo(
    () =>
      [
        { icon: Briefcase, value: messages.about.statYearsValue, label: messages.about.statYears },
        { icon: Award, value: '50+', label: messages.about.statProjects },
        { icon: Users, value: '30+', label: messages.about.statClients },
        { icon: GraduationCap, value: '1', label: messages.about.statDegrees },
      ] as const,
    [messages.about],
  );

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { x: -100, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.6,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        },
      );

      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        },
      );

      const paragraphs = textRef.current?.querySelectorAll('p');
      if (paragraphs) {
        gsap.fromTo(
          paragraphs,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.2,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 70%',
              toggleActions: 'play none none reverse',
            },
          },
        );
      }

      const statItems = statsRef.current?.querySelectorAll('.stat-item');
      if (statItems) {
        gsap.fromTo(
          statItems,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.1,
            scrollTrigger: {
              trigger: statsRef.current,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          },
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [messages.about]);

  const { about } = messages;

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative min-h-screen w-full py-24 lg:py-32 bg-[#050505]"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-red-950/5 via-transparent to-transparent" />

      <div className="relative z-10 section-padding max-w-[1800px] mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-4 relative">
            <h2 ref={titleRef} className="heading-lg text-white mb-8">
              {about.titleLine1}
              <span className="block text-red-600">{about.titleLine2}</span>
            </h2>

            <div
              ref={lineRef}
              className="hidden lg:block absolute start-0 top-48 w-px h-64 bg-gradient-to-b from-red-600 via-red-600/50 to-transparent origin-top"
            />

            <div className="hidden lg:block absolute -start-4 top-48 w-1 h-16 bg-red-600" />
          </div>

          <div className="lg:col-span-8 space-y-8">
            <div ref={textRef} className="space-y-6">
              <p className="text-lg sm:text-xl text-gray-300 leading-relaxed">
                {highlightText(about.p1, [
                  { match: about.highlightedRole, className: "text-red-500 font-semibold" },
                  { match: about.highlightedUniversity, className: "text-red-400" },
                ]).map((part, i) =>
                  part.className ? (
                    <span key={i} className={part.className}>{part.text}</span>
                  ) : (
                    <Fragment key={i}>{part.text}</Fragment>
                  ),
                )}
              </p>

              <p className="text-body text-gray-400 leading-relaxed">
                {highlightText(about.p2, [
                  { match: about.highlightedPlatforms, className: "text-white font-medium" },
                ]).map((part, i) =>
                  part.className ? (
                    <span key={i} className={part.className}>{part.text}</span>
                  ) : (
                    <Fragment key={i}>{part.text}</Fragment>
                  ),
                )}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-4 items-center">
              <span className="px-4 py-2 bg-red-950/30 border border-red-600/30 text-red-400 text-sm">
                {about.university}
              </span>
              <Link
                to={whoIsPath(locale)}
                className="text-red-500 hover:text-red-400 text-sm font-medium underline-offset-4 hover:underline"
              >
                {about.readFullBio}
              </Link>
            </div>
          </div>
        </div>

        <div
          ref={statsRef}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mt-20 lg:mt-32"
        >
          {stats.map((stat, index) => (
            <div
              key={index}
              className="stat-item card-dark p-6 lg:p-8 text-center group hover:border-red-600/50 transition-all duration-300"
            >
              <stat.icon className="w-8 h-8 text-red-600 mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <div className="text-4xl lg:text-5xl font-bold text-white mb-2 font-display">
                {stat.value}
              </div>
              <div className="text-sm text-gray-500 locale-uppercase-nav">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;

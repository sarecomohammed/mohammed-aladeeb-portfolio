import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Building2, Calendar, MapPin } from 'lucide-react';
import { useLocale } from '@/i18n/locale';

gsap.registerPlugin(ScrollTrigger);

const Experience = () => {
  const { messages } = useLocale();
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  const experiences = messages.experience.items;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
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
          duration: 1.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 80%',
            end: 'bottom 20%',
            scrub: 1,
          },
        },
      );

      const cards = timelineRef.current?.querySelectorAll('.experience-card');
      if (cards) {
        cards.forEach((card, index) => {
          const isEven = index % 2 === 0;
          gsap.fromTo(
            card,
            { x: isEven ? -80 : 80, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.6,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none reverse',
              },
            },
          );
        });
      }

      const dots = timelineRef.current?.querySelectorAll('.timeline-dot');
      if (dots) {
        dots.forEach((dot, index) => {
          gsap.fromTo(
            dot,
            { scale: 0, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.4,
              delay: index * 0.1,
              ease: 'back.out(2)',
              scrollTrigger: {
                trigger: dot,
                start: 'top 85%',
                toggleActions: 'play none none reverse',
              },
            },
          );
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [experiences]);

  const expCopy = messages.experience;

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative min-h-screen w-full py-24 lg:py-32 bg-[#050505]"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-red-950/5 to-transparent" />

      <div className="relative z-10 section-padding max-w-[1800px] mx-auto">
        <div className="text-center mb-16 lg:mb-24">
          <h2 ref={titleRef} className="heading-lg text-white inline-block">
            {expCopy.titleLine1}
            <span className="block text-red-600">{expCopy.titleLine2}</span>
          </h2>
          <div className="w-24 h-1 bg-red-600 mx-auto mt-6" />
        </div>

        <div ref={timelineRef} className="relative">
          <div
            ref={lineRef}
            className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-red-600 via-red-600/50 to-transparent origin-top -translate-x-1/2"
          />

          <div className="lg:hidden absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-red-600 via-red-600/50 to-transparent" />

          <div className="space-y-12 lg:space-y-0">
            {experiences.map((exp, index) => {
              const isEven = index % 2 === 0;
              const periodLabel =
                index === 0 ? expCopy.periodPresent : expCopy.periodPrevious;
              return (
                <div
                  key={`${exp.company}-${index}`}
                  className={`relative lg:grid lg:grid-cols-2 lg:gap-16 ${
                    index !== 0 ? 'lg:mt-12' : ''
                  }`}
                >
                  <div className="timeline-dot absolute left-4 lg:left-1/2 w-4 h-4 bg-red-600 rounded-full border-4 border-[#050505] -translate-x-1/2 top-6 z-10 shadow-[0_0_20px_rgba(255,0,0,0.5)]" />

                  <div
                    className={`experience-card ms-12 lg:ms-0 ${
                      isEven
                        ? 'lg:pe-16 lg:text-end'
                        : 'lg:col-start-2 lg:ps-16'
                    }`}
                  >
                    <div className="card-dark p-6 lg:p-8 group hover:border-red-600/50 transition-all duration-300">
                      <div
                        className={`flex flex-col sm:flex-row sm:items-center gap-3 mb-4 ${
                          isEven ? 'lg:flex-row-reverse' : ''
                        }`}
                      >
                        <div className="flex items-center gap-2 text-red-500">
                          <Building2 className="w-5 h-5 shrink-0" />
                          <span className="font-semibold text-lg">
                            {exp.company}
                          </span>
                        </div>
                        <div
                          className={`flex flex-wrap items-center gap-4 text-sm text-gray-500 ${
                            isEven ? 'lg:ml-auto' : ''
                          }`}
                        >
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4 shrink-0" />
                            {periodLabel}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-4 h-4 shrink-0" />
                            {exp.location}
                          </span>
                        </div>
                      </div>

                      <h3 className="text-xl lg:text-2xl font-bold text-white mb-3 font-display">
                        {exp.role}
                      </h3>

                      <p className="text-gray-400 text-sm lg:text-base leading-relaxed mb-4">
                        {exp.description}
                      </p>

                      <div
                        className={`flex flex-wrap gap-2 ${
                          isEven ? 'lg:justify-end' : ''
                        }`}
                      >
                        {exp.highlights.map((highlight, hIndex) => (
                          <span
                            key={hIndex}
                            className="px-3 py-1 bg-red-950/30 border border-red-600/30 text-red-400 text-xs locale-uppercase-nav"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;

import { useEffect, useId, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Briefcase,
  Building2,
  Calendar,
  ChevronDown,
  MapPin,
} from 'lucide-react';
import { useLocale, type Messages } from '@/i18n/locale';

gsap.registerPlugin(ScrollTrigger);

type ExperienceCopy = Messages['experience'];
type ExperienceItem = ExperienceCopy['items'][number];

function CompanyMark({
  exp,
}: {
  exp: ExperienceItem;
}) {
  const companyName = exp.company;
  const logoSrc = exp.logo;
  const logoAlt = exp.logoAlt || companyName;
  const monogram =
    exp.monogram || companyName.slice(0, 2).toUpperCase();

  if (logoSrc) {
    return (
      <div className="shrink-0 w-12 h-12 lg:w-14 lg:h-14 bg-white border border-red-900/30 flex items-center justify-center overflow-hidden p-1.5">
        <img
          src={logoSrc}
          alt={logoAlt}
          className="max-w-full max-h-full object-contain"
          loading="lazy"
          decoding="async"
        />
      </div>
    );
  }

  return (
    <div
      className="shrink-0 w-12 h-12 lg:w-14 lg:h-14 bg-gradient-to-br from-red-950/80 to-[#121212] border border-red-600/40 flex items-center justify-center"
      aria-hidden="true"
    >
      <span className="text-red-400 font-display text-lg lg:text-xl tracking-wider">
        {monogram}
      </span>
    </div>
  );
}

function ExperienceCard({
  exp,
  isEven,
  copy,
}: {
  exp: ExperienceItem;
  isEven: boolean;
  copy: ExperienceCopy;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const hasExpandable =
    exp.body.length > 0 ||
    exp.achievements.length > 0 ||
    Boolean(exp.featuredProject);

  return (
    <div className="card-dark p-6 lg:p-8 group hover:border-red-600/50 transition-all duration-300">
      <div
        className={`flex gap-4 mb-5 ${
          isEven ? 'lg:flex-row-reverse' : ''
        }`}
      >
        <CompanyMark exp={exp} />
        <div
          className={`min-w-0 flex-1 ${
            isEven ? 'lg:text-end' : ''
          }`}
        >
          <div
            className={`flex flex-wrap items-center gap-2 mb-2 ${
              isEven ? 'lg:justify-end' : ''
            }`}
          >
            {exp.companyUrl ? (
              <a
                href={exp.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-red-500 hover:text-red-400 transition-colors"
              >
                <Building2 className="w-5 h-5 shrink-0" />
                <span className="font-semibold text-lg">{exp.company}</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 text-red-500">
                <Building2 className="w-5 h-5 shrink-0" />
                <span className="font-semibold text-lg">{exp.company}</span>
              </span>
            )}
          </div>

          <h3 className="text-xl lg:text-2xl font-bold text-white mb-3 font-display leading-snug">
            {exp.role}
          </h3>

          <div
            className={`flex flex-wrap gap-x-4 gap-y-2 text-sm text-gray-500 ${
              isEven ? 'lg:justify-end' : ''
            }`}
          >
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4 shrink-0 text-red-600/80" />
              <span>
                {exp.period}
                <span className="text-gray-600 mx-1.5">·</span>
                {exp.duration}
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 shrink-0 text-red-600/80" />
              <span>
                {exp.location}
                <span className="text-gray-600 mx-1.5">·</span>
                {exp.workMode}
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Briefcase className="w-4 h-4 shrink-0 text-red-600/80" />
              <span>
                {copy.employmentLabel}: {exp.employmentType}
              </span>
            </span>
          </div>
        </div>
      </div>

      <p className="text-gray-300 text-sm lg:text-base leading-relaxed mb-4">
        {exp.summary}
      </p>

      <div
        className={`flex flex-wrap gap-2 mb-4 ${
          isEven ? 'lg:justify-end' : ''
        }`}
      >
        {exp.highlights.map((highlight) => (
          <span
            key={highlight}
            className="px-3 py-1 bg-red-950/30 border border-red-600/30 text-red-400 text-xs locale-uppercase-nav"
          >
            {highlight}
          </span>
        ))}
      </div>

      {exp.skills.length > 0 && (
        <div className={`mb-4 ${isEven ? 'lg:text-end' : ''}`}>
          <p className="text-xs text-gray-500 locale-uppercase-nav mb-2">
            {copy.skillsLabel}
          </p>
          <div
            className={`flex flex-wrap gap-2 ${
              isEven ? 'lg:justify-end' : ''
            }`}
          >
            {exp.skills.map((skill) => (
              <span
                key={skill}
                className="px-2.5 py-1 border border-white/10 text-gray-400 text-xs"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {hasExpandable && (
        <>
          <div
            id={panelId}
            hidden={!open}
            className="border-t border-red-900/30 pt-4 mt-2 space-y-4"
          >
            {exp.featuredProject && (
              <div className="bg-red-950/20 border border-red-600/20 p-4">
                <p className="text-xs text-red-400 locale-uppercase-nav mb-2">
                  {copy.projectLabel}
                </p>
                <p className="text-white font-semibold mb-2">
                  {exp.featuredProject.name}
                </p>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {exp.featuredProject.description}
                </p>
              </div>
            )}

            {exp.body.map((paragraph, paragraphIndex) => (
              <p
                key={`${exp.id}-body-${paragraphIndex}`}
                className="text-gray-400 text-sm lg:text-base leading-relaxed"
              >
                {paragraph}
              </p>
            ))}

            {exp.achievements.length > 0 && (
              <div>
                <p className="text-xs text-gray-500 locale-uppercase-nav mb-3">
                  {copy.achievementsLabel}
                </p>
                <ul className="space-y-2">
                  {exp.achievements.map((item, achievementIndex) => (
                    <li
                      key={`${exp.id}-achievement-${achievementIndex}`}
                      className="flex gap-3 text-sm text-gray-400 leading-relaxed"
                    >
                      <span className="mt-2 w-1.5 h-1.5 shrink-0 rounded-full bg-red-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <button
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((value) => !value)}
            className={`mt-4 inline-flex items-center gap-2 text-sm text-red-500 hover:text-red-400 transition-colors locale-uppercase-nav ${
              isEven ? 'lg:ms-auto lg:flex' : ''
            }`}
          >
            {open ? copy.readLess : copy.readMore}
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-300 ${
                open ? 'rotate-180' : ''
              }`}
            />
          </button>
        </>
      )}
    </div>
  );
}

const Experience = () => {
  const { messages } = useLocale();
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  const experiences = messages.experience.items;
  const expCopy = messages.experience;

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
              return (
                <div
                  key={exp.id}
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
                    <ExperienceCard
                      exp={exp}
                      isEven={isEven}
                      copy={expCopy}
                    />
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

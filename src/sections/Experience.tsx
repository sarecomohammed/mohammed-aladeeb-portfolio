import { useEffect, useId, useRef, useState } from "react";
import {
  Briefcase,
  Building2,
  Calendar,
  ChevronDown,
  MapPin,
} from "lucide-react";
import { useLocale, type Messages } from "@/i18n/locale";
import { useRegisterSection } from "@/context/SceneProgressContext";
import { gsap, prefersReducedMotion, PLAY_ONCE } from "@/lib/gsapSafe";

type ExperienceCopy = Messages["experience"];
type ExperienceItem = ExperienceCopy["items"][number];

function CompanyMark({ exp }: { exp: ExperienceItem }) {
  const companyName = exp.company;
  const logoSrc = exp.logo;
  const logoAlt = exp.logoAlt || companyName;
  const monogram = exp.monogram || companyName.slice(0, 2).toUpperCase();

  if (logoSrc) {
    return (
      <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden border border-white/10 bg-white p-1.5 lg:h-14 lg:w-14">
        <img
          src={logoSrc}
          alt={logoAlt}
          className="max-h-full max-w-full object-contain"
          loading="lazy"
          decoding="async"
        />
      </div>
    );
  }

  return (
    <div
      className="flex h-12 w-12 shrink-0 items-center justify-center border border-arch/40 bg-elevated lg:h-14 lg:w-14"
      aria-hidden="true"
    >
      <span className="font-display text-lg text-arch lg:text-xl">{monogram}</span>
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
    <div className="card-glass p-6 lg:p-8">
      <div className={`mb-5 flex gap-4 ${isEven ? "lg:flex-row-reverse" : ""}`}>
        <CompanyMark exp={exp} />
        <div className={`min-w-0 flex-1 ${isEven ? "lg:text-end" : ""}`}>
          <div
            className={`mb-2 flex flex-wrap items-center gap-2 ${
              isEven ? "lg:justify-end" : ""
            }`}
          >
            {exp.companyUrl ? (
              <a
                href={exp.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-arch transition-colors hover:text-arch-hover"
              >
                <Building2 className="h-5 w-5 shrink-0" />
                <span className="text-lg font-semibold">{exp.company}</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 text-arch">
                <Building2 className="h-5 w-5 shrink-0" />
                <span className="text-lg font-semibold">{exp.company}</span>
              </span>
            )}
          </div>

          <h3 className="mb-3 font-display text-xl leading-snug text-ink lg:text-2xl">
            {exp.role}
          </h3>

          <div
            className={`flex flex-wrap gap-x-4 gap-y-2 text-sm text-ink-muted ${
              isEven ? "lg:justify-end" : ""
            }`}
          >
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4 shrink-0 text-arch/80" />
              <span>
                {exp.period}
                <span className="mx-1.5 text-ink-muted/70">·</span>
                {exp.duration}
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 shrink-0 text-arch/80" />
              <span>
                {exp.location}
                <span className="mx-1.5 text-ink-muted/70">·</span>
                {exp.workMode}
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Briefcase className="h-4 w-4 shrink-0 text-arch/80" />
              <span>
                {copy.employmentLabel}: {exp.employmentType}
              </span>
            </span>
          </div>
        </div>
      </div>

      <p className="mb-4 text-sm leading-relaxed text-ink-secondary lg:text-base">
        {exp.summary}
      </p>

      <div
        className={`mb-4 flex flex-wrap gap-2 ${isEven ? "lg:justify-end" : ""}`}
      >
        {exp.highlights.map((highlight) => (
          <span
            key={highlight}
            className="border border-arch/30 bg-arch/10 px-3 py-1 text-xs text-arch locale-uppercase-nav"
          >
            {highlight}
          </span>
        ))}
      </div>

      {exp.skills.length > 0 && (
        <div className={`mb-4 ${isEven ? "lg:text-end" : ""}`}>
          <p className="mb-2 text-xs text-ink-muted locale-uppercase-nav">
            {copy.skillsLabel}
          </p>
          <div
            className={`flex flex-wrap gap-2 ${isEven ? "lg:justify-end" : ""}`}
          >
            {exp.skills.map((skill) => (
              <span
                key={skill}
                className="border border-white/10 px-2.5 py-1 text-xs text-ink-secondary"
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
            className="mt-2 space-y-4 border-t border-white/10 pt-4"
          >
            {exp.featuredProject && (
              <div className="border border-arch/20 bg-arch/10 p-4">
                <p className="mb-2 text-xs text-arch locale-uppercase-nav">
                  {copy.projectLabel}
                </p>
                <p className="mb-2 font-semibold text-ink">
                  {exp.featuredProject.name}
                </p>
                <p className="text-sm leading-relaxed text-ink-secondary">
                  {exp.featuredProject.description}
                </p>
              </div>
            )}

            {exp.body.map((paragraph, paragraphIndex) => (
              <p
                key={`${exp.id}-body-${paragraphIndex}`}
                className="text-sm leading-relaxed text-ink-secondary lg:text-base"
              >
                {paragraph}
              </p>
            ))}

            {exp.achievements.length > 0 && (
              <div>
                <p className="mb-3 text-xs text-ink-muted locale-uppercase-nav">
                  {copy.achievementsLabel}
                </p>
                <ul className="space-y-2">
                  {exp.achievements.map((item, achievementIndex) => (
                    <li
                      key={`${exp.id}-achievement-${achievementIndex}`}
                      className="flex gap-3 text-sm leading-relaxed text-ink-secondary"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-arch" />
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
            className={`mt-4 inline-flex items-center gap-2 text-sm text-arch transition-colors hover:text-arch-hover locale-uppercase-nav ${
              isEven ? "lg:ms-auto lg:flex" : ""
            }`}
          >
            {open ? copy.readLess : copy.readMore}
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-300 ${
                open ? "rotate-180" : ""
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
  const register = useRegisterSection("experience");
  const sectionRef = useRef<HTMLElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  const experiences = messages.experience.items;
  const expCopy = messages.experience;

  const setRefs = (el: HTMLElement | null) => {
    sectionRef.current = el;
    register(el);
  };

  useEffect(() => {
    if (prefersReducedMotion()) return;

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
            start: "top 80%",
            toggleActions: PLAY_ONCE,
          },
        },
      );

      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: timelineRef.current,
            start: "top 80%",
            end: "bottom 20%",
            scrub: 1,
          },
        },
      );

      const cards = timelineRef.current?.querySelectorAll(".experience-card");
      cards?.forEach((card, index) => {
        const isEven = index % 2 === 0;
        gsap.fromTo(
          card,
          { x: isEven ? -80 : 80, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: PLAY_ONCE,
            },
          },
        );
      });

      const dots = timelineRef.current?.querySelectorAll(".timeline-dot");
      dots?.forEach((dot, index) => {
        gsap.fromTo(
          dot,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.4,
            delay: index * 0.1,
            ease: "back.out(2)",
            scrollTrigger: {
              trigger: dot,
              start: "top 85%",
              toggleActions: PLAY_ONCE,
            },
          },
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [experiences]);

  return (
    <section
      ref={setRefs}
      id="experience"
      className="relative z-10 min-h-screen w-full bg-section/40 py-24 lg:py-32"
    >
      <div className="section-padding relative z-10 mx-auto max-w-[1800px]">
        <div className="mb-16 text-center lg:mb-24">
          <h2 ref={titleRef} className="heading-lg inline-block text-ink">
            {expCopy.titleLine1}
            <span className="block text-arch">{expCopy.titleLine2}</span>
          </h2>
          <div className="accent-underline" />
        </div>

        <div ref={timelineRef} className="relative">
          <div
            ref={lineRef}
            className="absolute start-1/2 top-0 bottom-0 hidden w-px origin-top -translate-x-1/2 bg-gradient-to-b from-arch via-arch/50 to-transparent lg:block rtl:translate-x-1/2"
          />

          {/* Logical start-4 so Arabic mobile timeline aligns on the right */}
          <div className="absolute start-4 top-0 bottom-0 w-px bg-gradient-to-b from-arch via-arch/50 to-transparent lg:hidden" />

          <div className="space-y-12 lg:space-y-0">
            {experiences.map((exp, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={exp.id}
                  className={`relative lg:grid lg:grid-cols-2 lg:gap-16 ${
                    index !== 0 ? "lg:mt-12" : ""
                  }`}
                >
                  <div className="timeline-dot absolute start-4 top-6 z-10 h-4 w-4 -translate-x-1/2 rounded-full border-4 border-canvas bg-arch shadow-[0_0_20px_rgba(229,72,77,0.5)] lg:start-1/2 rtl:translate-x-1/2" />

                  <div
                    className={`experience-card ms-12 lg:ms-0 ${
                      isEven
                        ? "lg:pe-16 lg:text-end"
                        : "lg:col-start-2 lg:ps-16"
                    }`}
                  >
                    <ExperienceCard exp={exp} isEven={isEven} copy={expCopy} />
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

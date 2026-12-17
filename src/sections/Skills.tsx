import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  BarChart3,
  Code2,
  Database,
  Figma,
  GitBranch,
  Layers,
  Lightbulb,
  LineChart,
  Palette,
  Target,
  TrendingUp,
  Users,
} from 'lucide-react';
import { useLocale } from '@/i18n/locale';

gsap.registerPlugin(ScrollTrigger);

const SKILL_ICONS = [
  Target,
  GitBranch,
  BarChart3,
  TrendingUp,
  Users,
  Palette,
  Code2,
  Database,
  LineChart,
  Lightbulb,
  Layers,
  Figma,
] as const;

const Skills = () => {
  const { locale, messages } = useLocale();
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const skills = messages.skills.items;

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

      const cards = gridRef.current?.querySelectorAll('.skill-card');
      if (cards) {
        gsap.fromTo(
          cards,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          },
        );
      }

      const progressBars = gridRef.current?.querySelectorAll('.progress-bar');
      if (progressBars) {
        progressBars.forEach((bar) => {
          const level = bar.getAttribute('data-level');
          gsap.fromTo(
            bar,
            { scaleX: 0 },
            {
              scaleX: level ? parseInt(level, 10) / 100 : 0,
              duration: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: bar,
                start: 'top 90%',
                toggleActions: 'play none none reverse',
              },
            },
          );
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [skills]);

  const skillCopy = messages.skills;
  const originClass =
    locale === 'ar' ? 'origin-right' : 'origin-left';

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative min-h-screen w-full py-24 lg:py-32 bg-[#050505]"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-red-950/5 via-transparent to-red-950/5" />

      <div className="absolute top-20 end-10 w-64 h-64 bg-red-600/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 start-10 w-48 h-48 bg-red-600/5 rounded-full blur-3xl" />

      <div className="relative z-10 section-padding max-w-[1800px] mx-auto">
        <div className="text-center mb-16 lg:mb-24">
          <h2 ref={titleRef} className="heading-lg text-white inline-block">
            {skillCopy.titleLine1}
            <span className="block text-red-600">{skillCopy.titleLine2}</span>
          </h2>
          <div className="w-24 h-1 bg-red-600 mx-auto mt-6" />
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">{skillCopy.intro}</p>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {skills.map((skill, index) => {
            const Icon = SKILL_ICONS[index];
            return (
              <div
                key={`${skill.name}-${index}`}
                className="skill-card card-dark p-6 group hover:border-red-600/50 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 bg-red-950/50 border border-red-600/30 flex items-center justify-center mb-4 group-hover:bg-red-600/20 group-hover:border-red-600/50 transition-all duration-300">
                  <Icon className="w-6 h-6 text-red-500 group-hover:text-red-400 group-hover:scale-110 transition-all duration-300" />
                </div>

                <h3 className="text-lg font-bold text-white mb-2 font-display">
                  {skill.name}
                </h3>

                <p className="text-gray-500 text-sm mb-4 leading-relaxed">
                  {skill.description}
                </p>

                <div className="relative">
                  <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
                    <div
                      className={`progress-bar h-full bg-gradient-to-r from-red-600 to-red-400 ${originClass}`}
                      data-level={skill.level}
                    />
                  </div>
                  <span className="text-xs text-red-500 mt-1 block">
                    {skill.level}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-16">
          <p className="text-gray-400 mb-6">{skillCopy.bottomLine}</p>
          <a href="#contact" className="btn-secondary inline-block">
            {skillCopy.collaborate}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Skills;

import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/i18n/locale";
import { useRegisterSection } from "@/context/SceneProgressContext";
import { gsap, ScrollTrigger, prefersReducedMotion, PLAY_ONCE } from "@/lib/gsapSafe";

const WepsCase = () => {
  const { messages } = useLocale();
  const register = useRegisterSection("weps");
  const sectionRef = useRef<HTMLElement | null>(null);
  const [active, setActive] = useState(0);
  const copy = messages.weps;

  const setRefs = (el: HTMLElement | null) => {
    sectionRef.current = el;
    register(el);
  };

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const steps = gsap.utils.toArray<HTMLElement>("[data-weps-step]");
      steps.forEach((step, index) => {
        ScrollTrigger.create({
          trigger: step,
          start: "top 70%",
          end: "bottom 40%",
          onEnter: () => setActive(index),
          onEnterBack: () => setActive(index),
        });

        gsap.fromTo(
          step,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: step,
              start: "top 85%",
              toggleActions: PLAY_ONCE,
            },
          },
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [copy.steps]);

  return (
    <section
      ref={setRefs}
      id="weps"
      className="relative z-10 min-h-screen w-full py-24 lg:py-32"
    >
      <div className="section-padding relative mx-auto max-w-[1800px]">
        <div className="mb-14 max-w-2xl lg:mb-20">
          <p className="tech-label mb-3 text-accent-amber">{copy.eyebrow}</p>
          <h2 className="heading-lg text-ink">
            {copy.title}
            <span className="mt-1 block text-arch">{copy.titleAccent}</span>
          </h2>
          <div className="accent-underline ms-0" />
          <p className="text-body mt-6">{copy.intro}</p>
          <div className="mt-8 inline-flex items-center gap-4 rounded-xl bg-white p-3">
            <img
              src="/images/weps-logo.png"
              alt={copy.logoAlt}
              className="h-12 w-auto object-contain"
              loading="lazy"
            />
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2 lg:gap-10">
          {copy.steps.map((step, index) => (
            <article
              key={step.id}
              data-weps-step
              className={`card-glass p-6 lg:p-8 transition-all duration-500 ${
                active === index
                  ? "border-amber/40 shadow-[0_0_40px_rgba(245,165,36,0.12)]"
                  : "opacity-80"
              }`}
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="font-mono-tech text-sm text-accent-amber">
                  {step.label}
                </span>
                <span className="h-px flex-1 bg-white/10" />
              </div>
              <h3 className="font-display text-2xl text-ink">{step.title}</h3>
              <p className="mt-3 text-ink-secondary leading-relaxed">
                {step.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WepsCase;

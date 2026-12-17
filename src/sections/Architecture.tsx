import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/i18n/locale";
import { useRegisterSection } from "@/context/SceneProgressContext";
import { gsap, prefersReducedMotion, PLAY_ONCE } from "@/lib/gsapSafe";

const Architecture = () => {
  const { messages } = useLocale();
  const register = useRegisterSection("architecture");
  const sectionRef = useRef<HTMLElement | null>(null);
  const [openId, setOpenId] = useState<string | null>("pipeline");
  const copy = messages.architecture;

  const setRefs = (el: HTMLElement | null) => {
    sectionRef.current = el;
    register(el);
  };

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-arch-card]",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: PLAY_ONCE,
          },
        },
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [copy.cards]);

  return (
    <section
      ref={setRefs}
      id="architecture"
      className="relative z-10 min-h-screen w-full py-24 lg:py-32"
    >
      <div className="section-padding relative mx-auto max-w-[1800px]">
        <div className="mb-14 max-w-2xl">
          <p className="tech-label mb-3 text-accent-cyan">{copy.eyebrow}</p>
          <h2 className="heading-lg text-ink">
            {copy.title}
            <span className="mt-1 block text-accent-cyan">{copy.titleAccent}</span>
          </h2>
          <div className="accent-underline ms-0" />
          <p className="text-body mt-6">{copy.intro}</p>
        </div>

        <div className="mb-10 flex flex-wrap gap-3">
          {copy.layers.map((layer) => (
            <div
              key={layer.id}
              className="glass-panel rounded-lg px-4 py-3"
              title={layer.description}
            >
              <p className="tech-label text-accent-cyan">{layer.name}</p>
              <p className="mt-1 max-w-xs text-sm text-ink-secondary">
                {layer.description}
              </p>
            </div>
          ))}
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {copy.cards.map((card) => {
            const open = openId === card.id;
            return (
              <button
                key={card.id}
                type="button"
                data-arch-card
                onClick={() => setOpenId(open ? null : card.id)}
                className={`card-glass p-6 text-start transition ${
                  open ? "border-cyan/40" : ""
                }`}
              >
                <p className="tech-label mb-2 text-accent-cyan">{card.title}</p>
                {card.metric ? (
                  <p className="ltr-metric mb-3 font-display text-2xl text-ink">
                    {card.metric}
                  </p>
                ) : null}
                <p
                  className={`text-sm leading-relaxed text-ink-secondary ${
                    open ? "" : "line-clamp-3"
                  }`}
                >
                  {card.body}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Architecture;

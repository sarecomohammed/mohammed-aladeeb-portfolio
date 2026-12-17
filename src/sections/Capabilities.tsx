import { useEffect, useRef } from "react";
import {
  Database,
  Layers,
  LineChart,
  Code2,
} from "lucide-react";
import { useLocale } from "@/i18n/locale";
import { gsap, prefersReducedMotion, PLAY_ONCE } from "@/lib/gsapSafe";

const ICONS = [Layers, Code2, Database, LineChart] as const;

const Capabilities = () => {
  const { messages } = useLocale();
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const copy = messages.capabilities;

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        gridRef.current?.querySelectorAll(".capability-card") || [],
        { y: 50, opacity: 0, rotateX: 8 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 85%",
            toggleActions: PLAY_ONCE,
          },
        },
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [copy.clusters]);

  return (
    <section
      ref={sectionRef}
      id="capabilities"
      className="relative z-10 min-h-screen w-full py-24 lg:py-32"
    >
      <div className="section-padding relative z-10 mx-auto max-w-[1800px]">
        <div className="mb-16 text-center lg:mb-20">
          <h2 className="heading-lg inline-block text-ink">
            {copy.titleLine1}
            <span className="block text-accent-cyan">{copy.titleLine2}</span>
          </h2>
          <div className="accent-underline" />
          <p className="mx-auto mt-6 max-w-2xl text-ink-secondary">{copy.intro}</p>
        </div>

        <div
          ref={gridRef}
          className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4"
          style={{ perspective: "1000px" }}
        >
          {copy.clusters.map((cluster, index) => {
            const Icon = ICONS[index] ?? Layers;
            return (
              <article
                key={cluster.id}
                className="capability-card card-glass group p-6 transition duration-500 hover:-translate-y-2 hover:rotate-[-1deg]"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-cyan/30 bg-cyan/10">
                  <Icon className="h-6 w-6 text-accent-cyan transition group-hover:scale-110" />
                </div>
                <h3 className="font-display text-xl text-ink">{cluster.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {cluster.description}
                </p>
                <ul className="mt-5 space-y-2">
                  {cluster.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 font-mono-tech text-xs text-ink-muted"
                    >
                      <span className="h-1 w-1 rounded-full bg-arch" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <p className="mb-6 text-ink-secondary">{copy.bottomLine}</p>
          <a href="#contact" className="btn-secondary inline-flex">
            {copy.collaborate}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Capabilities;

import { useMemo, useState } from "react";
import { X } from "lucide-react";
import { useLocale } from "@/i18n/locale";
import { useRegisterSection } from "@/context/SceneProgressContext";

type ViewMode = "stack" | "orbital" | "grid";

const Projects = () => {
  const { messages } = useLocale();
  const register = useRegisterSection("projects");
  const [view, setView] = useState<ViewMode>("orbital");
  const [activeId, setActiveId] = useState<string | null>(null);
  const copy = messages.projects;

  const active = useMemo(
    () => copy.items.find((item) => item.id === activeId) ?? null,
    [activeId, copy.items],
  );

  const views: { id: ViewMode; label: string }[] = [
    { id: "stack", label: copy.viewStack },
    { id: "orbital", label: copy.viewOrbital },
    { id: "grid", label: copy.viewGrid },
  ];

  return (
    <section
      ref={register}
      id="projects"
      className="relative z-10 min-h-screen w-full py-24 lg:py-32"
    >
      <div className="section-padding relative mx-auto max-w-[1800px]">
        <div className="mb-10 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="tech-label mb-3 text-accent-cyan">{copy.eyebrow}</p>
            <h2 className="heading-lg text-ink">
              {copy.title}
              <span className="mt-1 block text-arch">{copy.titleAccent}</span>
            </h2>
            <div className="accent-underline ms-0" />
            <p className="text-body mt-6">{copy.intro}</p>
          </div>

          <div
            className="glass-panel inline-flex rounded-xl p-1"
            role="group"
            aria-label={copy.viewLabel}
          >
            {views.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setView(v.id)}
                className={`rounded-lg px-4 py-2 text-sm transition ${
                  view === v.id
                    ? "bg-arch text-white"
                    : "text-ink-secondary hover:text-ink"
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>

        <div
          className={
            view === "grid"
              ? "grid gap-5 sm:grid-cols-2"
              : view === "stack"
                ? "relative mx-auto max-w-3xl"
                : "relative mx-auto flex min-h-[420px] max-w-4xl items-center justify-center"
          }
          style={
            view !== "grid"
              ? { perspective: "1200px" }
              : undefined
          }
        >
          {copy.items.map((item, index) => {
            const stackStyle =
              view === "stack"
                ? {
                    transform: `translateY(${index * 28}px) translateZ(${-index * 40}px) rotateX(8deg)`,
                    zIndex: copy.items.length - index,
                  }
                : undefined;

            const orbitalAngle = (index / copy.items.length) * Math.PI * 2;
            const orbitalStyle =
              view === "orbital"
                ? {
                    position: "absolute" as const,
                    transform: `translate(-50%, -50%) rotate(${(orbitalAngle * 180) / Math.PI}deg) translateX(150px) rotate(${(-orbitalAngle * 180) / Math.PI}deg)`,
                    left: "50%",
                    top: "50%",
                  }
                : undefined;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={`card-glass group p-5 text-start transition duration-500 hover:-translate-y-1 ${
                  view === "stack" ? "absolute inset-x-0 top-0 w-full" : ""
                } ${view === "orbital" ? "w-[220px]" : ""}`}
                style={{ ...stackStyle, ...orbitalStyle }}
              >
                {item.logo ? (
                  <div className="mb-4 inline-flex rounded-lg bg-white p-2">
                    <img
                      src={item.logo}
                      alt=""
                      className="h-8 w-auto object-contain"
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <p className="tech-label mb-3 text-accent-cyan">
                    {item.tags[0]}
                  </p>
                )}
                <h3 className="font-display text-xl text-ink group-hover:text-accent-cyan">
                  {item.title}
                </h3>
                <p className="mt-2 line-clamp-3 text-sm text-ink-secondary">
                  {item.summary}
                </p>
                <span className="mt-4 inline-block text-sm text-arch">
                  {copy.explore}
                </span>
              </button>
            );
          })}
          {view === "stack" ? <div className="h-[340px]" /> : null}
          {view === "orbital" ? (
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan/30" />
          ) : null}
        </div>
      </div>

      {active ? (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-canvas/70 p-4 backdrop-blur-md sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
        >
          <div className="card-glass max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl p-6 sm:p-8">
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                {active.logo ? (
                  <div className="mb-3 inline-flex rounded-lg bg-white p-2">
                    <img
                      src={active.logo}
                      alt=""
                      className="h-10 w-auto object-contain"
                    />
                  </div>
                ) : null}
                <h3 className="font-display text-2xl text-ink">{active.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveId(null)}
                className="rounded-lg border border-white/10 p-2 text-ink-secondary hover:text-ink"
                aria-label={copy.close}
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="text-ink-secondary leading-relaxed">{active.details}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {active.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-white/10 px-2.5 py-1 font-mono-tech text-xs text-accent-cyan"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
};

export default Projects;

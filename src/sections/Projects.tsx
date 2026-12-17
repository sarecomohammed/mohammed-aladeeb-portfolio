import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useLocale } from "@/i18n/locale";
import { useRegisterSection } from "@/context/SceneProgressContext";

type ViewMode = "stack" | "orbital" | "grid";

const Projects = () => {
  const { locale, messages } = useLocale();
  const register = useRegisterSection("projects");
  const [view, setView] = useState<ViewMode>("stack");
  const [focusIndex, setFocusIndex] = useState(0);
  const [activeId, setActiveId] = useState<string | null>(null);
  const copy = messages.projects;
  const count = copy.items.length;

  const active = useMemo(
    () => copy.items.find((item) => item.id === activeId) ?? null,
    [activeId, copy.items],
  );

  const views: { id: ViewMode; label: string }[] = [
    { id: "stack", label: copy.viewStack },
    { id: "orbital", label: copy.viewOrbital },
    { id: "grid", label: copy.viewGrid },
  ];

  const stepFocus = (delta: number) => {
    setFocusIndex((prev) => (prev + delta + count) % count);
  };

  const rtl = locale === "ar";

  /** Signed shortest ring offset in [-floor(n/2), ...] */
  const relativeOffset = (index: number) => {
    let d = index - focusIndex;
    if (d > count / 2) d -= count;
    if (d < -count / 2) d += count;
    return d;
  };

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
                onClick={() => {
                  setView(v.id);
                  setFocusIndex(0);
                }}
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

        {view === "grid" ? (
          <div className="grid gap-5 sm:grid-cols-2">
            {copy.items.map((item) => (
              <ProjectCard
                key={item.id}
                item={item}
                explore={copy.explore}
                onOpen={() => setActiveId(item.id)}
              />
            ))}
          </div>
        ) : null}

        {view === "stack" ? (
          <div
            className="relative mx-auto max-w-xl"
            style={{ perspective: "1400px", minHeight: 380 }}
          >
            {copy.items.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setFocusIndex(index);
                  setActiveId(item.id);
                }}
                className="card-glass absolute inset-x-0 top-0 w-full p-5 text-start transition duration-500 hover:-translate-y-1"
                style={{
                  transform: `translateY(${index * 36}px) translateZ(${-index * 48}px) rotateX(${6 + index}deg)`,
                  zIndex: count - index,
                }}
              >
                <CardBody item={item} explore={copy.explore} />
              </button>
            ))}
            <div className="h-[380px]" aria-hidden />
          </div>
        ) : null}

        {view === "orbital" ? (
          <div className="relative mx-auto max-w-6xl">
            {/* Focus carousel: front + clear left/right sides; far cards fully hidden */}
            <div
              className="relative mx-auto h-[420px] sm:h-[440px]"
              style={{ perspective: "1600px" }}
            >
              {copy.items.map((item, index) => {
                const offset = relativeOffset(index);
                const abs = Math.abs(offset);
                const side = rtl ? -1 : 1;
                const x = offset * side * 360;
                const z = abs === 0 ? 80 : abs === 1 ? -60 : -220;
                const y = abs === 0 ? 0 : abs === 1 ? 16 : 40;
                const scale = abs === 0 ? 1 : abs === 1 ? 0.82 : 0.6;
                const opacity = abs === 0 ? 1 : abs === 1 ? 0.72 : 0;
                const visible = abs <= 1;

                return (
                  <button
                    key={item.id}
                    type="button"
                    tabIndex={visible ? 0 : -1}
                    aria-hidden={!visible}
                    onClick={() => {
                      if (offset === 0) setActiveId(item.id);
                      else setFocusIndex(index);
                    }}
                    className={`card-glass absolute left-1/2 top-1/2 w-[min(250px,68vw)] p-5 text-start transition-all duration-500 ease-out ${
                      offset === 0
                        ? "border-cyan/50 shadow-[0_0_60px_rgba(56,189,248,0.25)]"
                        : ""
                    } ${visible ? "" : "pointer-events-none"}`}
                    style={{
                      transform: `translate(-50%, -50%) translate3d(${x}px, ${y}px, ${z}px) scale(${scale})`,
                      zIndex: 40 - abs * 10,
                      opacity,
                    }}
                    aria-current={offset === 0 ? "true" : undefined}
                  >
                    <CardBody
                      item={item}
                      explore={copy.explore}
                      compact={offset !== 0}
                    />
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => stepFocus(rtl ? 1 : -1)}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 text-ink-secondary transition hover:border-cyan hover:text-cyan"
                aria-label={rtl ? copy.next : copy.previous}
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <div
                className="flex gap-2"
                role="tablist"
                aria-label={copy.viewLabel}
              >
                {copy.items.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={focusIndex === index}
                    onClick={() => setFocusIndex(index)}
                    className={`h-2.5 w-2.5 rounded-full transition ${
                      focusIndex === index
                        ? "scale-125 bg-arch"
                        : "bg-white/25 hover:bg-white/50"
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => stepFocus(rtl ? -1 : 1)}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 text-ink-secondary transition hover:border-cyan hover:text-cyan"
                aria-label={rtl ? copy.previous : copy.next}
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        ) : null}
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
                  className="ltr-metric rounded-md border border-white/10 px-2.5 py-1 font-mono-tech text-xs text-accent-cyan"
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

type ProjectItem = {
  id: string;
  title: string;
  summary: string;
  details: string;
  tags: string[];
  logo: string | null;
};

function CardBody({
  item,
  explore,
  compact = false,
}: {
  item: ProjectItem;
  explore: string;
  compact?: boolean;
}) {
  return (
    <>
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
        <p className="ltr-metric tech-label mb-3 text-accent-cyan">
          {item.tags[0]}
        </p>
      )}
      <h3 className="font-display text-xl text-ink">{item.title}</h3>
      <p
        className={`mt-2 text-sm text-ink-secondary ${
          compact ? "line-clamp-2" : "line-clamp-3"
        }`}
      >
        {item.summary}
      </p>
      {!compact ? (
        <span className="mt-4 inline-block text-sm text-arch">{explore}</span>
      ) : null}
    </>
  );
}

function ProjectCard({
  item,
  explore,
  onOpen,
}: {
  item: ProjectItem;
  explore: string;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="card-glass group p-5 text-start transition duration-500 hover:-translate-y-1"
    >
      <CardBody item={item} explore={explore} />
    </button>
  );
}

export default Projects;

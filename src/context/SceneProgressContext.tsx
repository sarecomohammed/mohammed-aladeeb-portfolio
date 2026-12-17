import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useIsMobile } from "@/hooks/useIsMobile";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useLocale } from "@/i18n/locale";

export type SceneChapter =
  | "hero"
  | "weps"
  | "architecture"
  | "projects"
  | "experience"
  | "contact";

type PointerState = { x: number; y: number };

type SceneProgressValue = {
  chapter: SceneChapter;
  progress: number;
  chapterProgress: number;
  pointer: PointerState;
  rtl: boolean;
  reducedMotion: boolean;
  isMobile: boolean;
  subjectOffsetX: number;
  registerSection: (id: SceneChapter, el: HTMLElement | null) => void;
};

const SceneProgressContext = createContext<SceneProgressValue | null>(null);

const CHAPTER_ORDER: SceneChapter[] = [
  "hero",
  "weps",
  "architecture",
  "projects",
  "experience",
  "contact",
];

export function SceneProgressProvider({ children }: { children: ReactNode }) {
  const { locale } = useLocale();
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const rtl = locale === "ar";

  const [chapter, setChapter] = useState<SceneChapter>("hero");
  const [progress, setProgress] = useState(0);
  const [chapterProgress, setChapterProgress] = useState(0);
  const [pointer, setPointer] = useState<PointerState>({ x: 0, y: 0 });

  const sectionsRef = useRef<Partial<Record<SceneChapter, HTMLElement>>>({});

  const registerSection = useCallback(
    (id: SceneChapter, el: HTMLElement | null) => {
      if (el) sectionsRef.current[id] = el;
      else delete sectionsRef.current[id];
    },
    [],
  );

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      setProgress(Math.min(1, Math.max(0, window.scrollY / max)));

      let active: SceneChapter = "hero";
      let best = Number.POSITIVE_INFINITY;
      let localProgress = 0;

      for (const id of CHAPTER_ORDER) {
        const el = sectionsRef.current[id];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const mid = Math.abs(rect.top + rect.height * 0.25);
        if (mid < best && rect.bottom > 80) {
          best = mid;
          active = id;
          const visible = Math.min(window.innerHeight, Math.max(0, -rect.top + window.innerHeight * 0.3));
          localProgress = Math.min(1, Math.max(0, visible / Math.max(rect.height * 0.6, 1)));
        }
      }

      setChapter(active);
      setChapterProgress(localProgress);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (reducedMotion || isMobile) {
      setPointer({ x: 0, y: 0 });
      return;
    }

    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      setPointer({ x: nx, y: ny });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reducedMotion, isMobile]);

  const subjectOffsetX = rtl ? -2.4 : 2.4;

  const value = useMemo(
    () => ({
      chapter,
      progress,
      chapterProgress,
      pointer,
      rtl,
      reducedMotion,
      isMobile,
      subjectOffsetX,
      registerSection,
    }),
    [
      chapter,
      progress,
      chapterProgress,
      pointer,
      rtl,
      reducedMotion,
      isMobile,
      subjectOffsetX,
      registerSection,
    ],
  );

  return (
    <SceneProgressContext.Provider value={value}>
      {children}
    </SceneProgressContext.Provider>
  );
}

export function useSceneProgress() {
  const ctx = useContext(SceneProgressContext);
  if (!ctx) {
    throw new Error("useSceneProgress must be used within SceneProgressProvider");
  }
  return ctx;
}

export function useRegisterSection(id: SceneChapter) {
  const { registerSection } = useSceneProgress();
  const ref = useCallback(
    (el: HTMLElement | null) => {
      registerSection(id, el);
    },
    [id, registerSection],
  );
  return ref;
}

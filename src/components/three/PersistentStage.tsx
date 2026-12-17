import { Component, Suspense, lazy, type ReactNode } from "react";
import { BlueprintFallback } from "./BlueprintFallback";
import { useIsMobile } from "@/hooks/useIsMobile";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const StageCanvas = lazy(() => import("./StageCanvas"));

class WebGLErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function StageInner() {
  const isMobile = useIsMobile();
  const reducedMotion = useReducedMotion();

  return (
    <WebGLErrorBoundary fallback={<BlueprintFallback />}>
      <Suspense fallback={<BlueprintFallback />}>
        <StageCanvas isMobile={isMobile} reducedMotion={reducedMotion} />
      </Suspense>
    </WebGLErrorBoundary>
  );
}

/** Fixed full-viewport 3D stage — decorative, aria-hidden. */
export function PersistentStage() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0"
      aria-hidden="true"
    >
      <StageInner />
      {/* Contrast scrim so HTML text stays WCAG-friendly */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#070B14]/85 via-[#070B14]/35 to-transparent rtl:bg-gradient-to-l" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#070B14]/50 via-transparent to-[#070B14]/75" />
    </div>
  );
}

export default PersistentStage;

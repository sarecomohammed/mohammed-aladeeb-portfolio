import { lazy, Suspense, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navigation from "./sections/Navigation";
import Hero from "./sections/Hero";
import WepsCase from "./sections/WepsCase";
import Architecture from "./sections/Architecture";
import Projects from "./sections/Projects";
import Experience from "./sections/Experience";
import Capabilities from "./sections/Capabilities";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";
import { SceneProgressProvider } from "./context/SceneProgressContext";
import { BlueprintFallback } from "./components/three/BlueprintFallback";

gsap.registerPlugin(ScrollTrigger);

const PersistentStage = lazy(
  () => import("./components/three/PersistentStage"),
);

function App() {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    ScrollTrigger.refresh();
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <SceneProgressProvider>
      <div className="relative min-h-screen overflow-x-hidden bg-canvas text-ink">
        <Suspense fallback={<BlueprintFallback />}>
          <PersistentStage />
        </Suspense>

        <Navigation />

        <main className="relative z-10">
          <Hero />
          <WepsCase />
          <Architecture />
          <Projects />
          <Experience />
          <Capabilities />
          <Contact />
        </main>

        <Footer />
      </div>
    </SceneProgressProvider>
  );
}

export default App;

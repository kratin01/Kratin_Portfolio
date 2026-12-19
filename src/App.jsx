import { lazy, Suspense, useCallback, useLayoutEffect, useRef, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation, useNavigationType } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Navbar from "./components/Navbar";
import Loader from "./components/Loader";
import HeroSection from "./components/Herosection";
import ProjectsSection from "./components/ProjectsSection";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import ContactSection from "./components/ContactSection";

const ProjectsPage = lazy(() => import("./pages/ProjectsPage"));
const CLIMode = lazy(() => import("./pages/CLIMode"));

function PageScroll() {
  const { pathname } = useLocation();
  const navigation = useNavigationType();
  const homePosition = useRef(null);

  useLayoutEffect(() => {
    // Save the landing page position before React replaces it with a shorter page.
    if (pathname === "/") {
      if (navigation === "POP" && homePosition.current !== null) {
        window.scrollTo({ top: homePosition.current, behavior: "instant" });
      } else {
        const id = window.location.hash.slice(1) || "home";
        document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
      }
      return () => { homePosition.current = window.scrollY; };
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, navigation]);

  return null;
}

function Portfolio({ replayIntro }) {
  return (
    <>
      <a className="skip-link" href="#projects">Skip to projects</a>
      <Navbar replayIntro={replayIntro} />
      <main>
        <HeroSection />
        <ProjectsSection />
        <AboutSection />
        <SkillsSection />
        <ContactSection />
      </main>
    </>
  );
}

export default function App() {
  // Leave direct section links and Back from the archive or terminal unobstructed.
  const [intro, setIntro] = useState(() =>
    window.location.pathname === "/" && ["", "#home"].includes(window.location.hash)
  );
  const finishIntro = useCallback(() => setIntro(false), []);

  return (
    <BrowserRouter>
      {intro && <Loader onFinish={finishIntro} />}
      <Toaster position="top-center" />
      <Suspense fallback={<div className="wrap section-block" role="status">Loading…</div>}>
        <PageScroll />
        <Routes>
          <Route path="/" element={<Portfolio replayIntro={() => setIntro(true)} />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/cli" element={<CLIMode />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

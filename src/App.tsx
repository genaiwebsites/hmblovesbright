import { useEffect } from "react";
import { MotionConfig } from "motion/react";
import { Preloader } from "./components/Preloader";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { RedMark } from "./components/RedMark";
import { Manifesto } from "./components/Manifesto";
import { FrontPage } from "./components/FrontPage";
import { Road } from "./components/Road";
import { Film } from "./components/Film";
import { Match } from "./components/Match";
import { Haan } from "./components/Haan";
import { Footer } from "./components/Footer";
import { Cursor } from "./components/Cursor";
import { startSmoothScroll } from "./lib/smooth";

export function App() {
  useEffect(() => startSmoothScroll(), []);
  return (
    <MotionConfig reducedMotion="user">
      <Preloader />
      <a href="#main" className="sr-only z-[90] rounded-full bg-ink px-5 py-3 text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <RedMark />
        <Manifesto />
        <FrontPage />
        <Road />
        <Film />
        <Match />
        <Haan />
      </main>
      <Footer />
      <Cursor />
    </MotionConfig>
  );
}

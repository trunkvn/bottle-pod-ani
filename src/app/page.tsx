"use client";

import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import HeroBanner from "./components/HeroBanner/HeroBanner";
import IntroSection from "./components/Intro/IntroSection";
import BotteSection from "./components/Bottle/BotteSection";
import SofiCapsules from "./components/SofiCapsules/SofiCapsules";
import Showcases from "./components/Showcases/Showcases";
import Footer from "./components/Footer/Footer";
import Preloader from "./components/Preloader/Preloader";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const page = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (window.innerWidth < 1024) return;

    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
    });
    lenis.on("scroll", ScrollTrigger.update);
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <Preloader onComplete={() => setLoaded(true)} />
      <main
        id="main-wrapper"
        className={`relative w-full overlow-x-hidden ${!loaded ? "h-screen overflow-hidden" : ""}`}
      >
        <HeroBanner isLoaded={loaded} />
        <IntroSection />
        <BotteSection />
        <SofiCapsules />
        <Footer />
      </main>
    </>
  );
};

export default page;

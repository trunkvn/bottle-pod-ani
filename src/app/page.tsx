"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import HeroBanner from "./components/HeroBanner/HeroBanner";
import IntroSection from "./components/Intro/IntroSection";
import BotteSection from "./components/Bottle/BotteSection";
import SofiCapsules from "./components/SofiCapsules/SofiCapsules";
import Showcases from "./components/Showcases/Showcases";
import Footer from "./components/Footer/Footer";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const page = () => {
  useEffect(() => {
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
    <main id="main-wrapper" className="relative w-full overlow-x-hidden ">
      <HeroBanner />
      <IntroSection />
      <BotteSection />
      <SofiCapsules />
      <Footer />
    </main>
  );
};

export default page;

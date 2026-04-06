"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Logo from "@/app/icons/Logo";

interface PreloaderProps {
  onComplete?: () => void;
}

const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Progress counter simulation
    const counter = { val: 0 };
    gsap.to(counter, {
      val: 100,
      duration: 2.5,
      ease: "power2.inOut",
      onUpdate: () => {
        const rounded = Math.round(counter.val);
        setProgress(rounded);
        if (numberRef.current) {
          numberRef.current.innerText = rounded.toString();
        }
      },
      onComplete: () => {
        // Exit animation
        const tl = gsap.timeline({
          onComplete: () => {
            if (onComplete) onComplete();
          },
        });

        tl.to(logoRef.current, {
          y: -20,
          opacity: 0,
          duration: 0.8,
          ease: "power3.in",
        })
          .to(
            numberRef.current,
            {
              y: 20,
              opacity: 0,
              duration: 0.8,
              ease: "power3.in",
            },
            "<",
          )
          .to(containerRef.current, {
            yPercent: -100,
            duration: 1.2,
            ease: "power4.inOut",
          });
      },
    });

    // Logo pulse
    gsap.to(logoRef.current, {
      scale: 1.1,
      duration: 1,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut",
    });
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] bg-[#121212] flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-baseline">
        <span
          ref={numberRef}
          className="text-white text-[6vw] font-medium leading-none tracking-tighter"
        >
          0
        </span>
        <span className="text-white text-[2vw] mb-4 ml-2 font-medium opacity-50">
          %
        </span>
      </div>
      {/* ProgressBar background effect */}
      <div
        className="absolute bottom-0 left-0 h-[2px] bg-white transition-all duration-300"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};

export default Preloader;

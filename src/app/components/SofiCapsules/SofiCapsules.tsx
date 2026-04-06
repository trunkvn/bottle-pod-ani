"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Showcases from "../Showcases/Showcases";

const capsulesData = [
  {
    title: "valerian",
    subtitle: "lat.// valeriana officinalis",
    type: "relax",
    targetState: "sleep",
    metricLabel: "impact",
    metricValue: ">51%",
  },
  {
    title: "passiflora",
    subtitle: "lat.// passiflora incarnata",
    type: "rest",
    targetState: "calm + sleep",
    metricLabel: "sleep improvement",
    metricValue: "2.1x",
  },
  {
    title: "ashwagandha",
    subtitle: "lat.// withania somnifera",
    type: "balance",
    targetState: "calm",
    metricLabel: "confidence",
    metricValue: ">96%",
  },
];

const TEMP_IMAGE_URL =
  "https://www.sofihealth.com/_next/image?url=%2Fimages%2Fformulations%2Fpassiflora.webp&w=96&q=75";

const SofiCapsules = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (sectionRef.current) {
      const prevSection = sectionRef.current
        .previousElementSibling as HTMLElement;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%", // Kích hoạt khi section chạm 60% màn hình
          end: "bottom 30%", // Trả về màu cũ khi đáy section vượt qua 30% màn hình
          toggleActions: "play reverse play reverse",
        },
      });

      // Đổi nền section trên từ trắng/be sang đen
      if (prevSection) {
        // Đổi nền chung của section
        tl.to(
          prevSection,
          {
            backgroundColor: "#000000",
            duration: 1,
          },
          0,
        );

        // Đổi nền của các container con bị ghi đè (như container 3D)
        const bgTransitions = prevSection.querySelectorAll(".bg-transition");
        if (bgTransitions.length > 0) {
          tl.to(bgTransitions, { backgroundColor: "#000000", duration: 1 }, 0);
        }

        // Đổi các text màu đen ở section cuối thành màu trắng
        const blackTexts = prevSection.querySelectorAll(".text-black");
        if (blackTexts.length > 0) {
          tl.to(blackTexts, { color: "#f3f3f3", duration: 1 }, 0);
        }

        // Đổi màu vạch chia cắt
        const blackLines = prevSection.querySelectorAll(
          '[class*="bg-black/20"]',
        );
        if (blackLines.length > 0) {
          tl.to(
            blackLines,
            { backgroundColor: "rgba(255, 255, 255, 0.2)", duration: 1 },
            0,
          );
        }
      }

      // Từ màu chữ đen thành trắng tổng thể
      tl.fromTo(
        sectionRef.current,
        { backgroundColor: "#f3f3f3", color: "#000000" },
        { backgroundColor: "#000000", color: "#f3f3f3", duration: 1 },
        0,
      );

      return () => {
        tl.kill();
      };
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      className="px-4 md:px-8 py-16 md:py-24 font-sans w-full min-h-screen"
      style={{ backgroundColor: "#f3f3f3", color: "#000000" }}
    >
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-32 gap-8">
        <h2
          ref={titleRef}
          className="text-6xl md:text-[120px] tracking-tighter leading-none font-medium"
        >
          sofi capsules
        </h2>
        <p className="max-w-[400px] text-[13px] md:text-sm leading-snug opacity-80">
          we add new plants to our range of formulations every season. to try
          them ahead of general release, sign up for our pioneer program. you
          can find out more here.
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {capsulesData.map((capsule, index) => (
          <div
            key={index}
            className="bg-[#111111] text-white border border-[#222222] p-6 flex flex-col group hover:border-[#444] transition-colors duration-300"
          >
            {/* Card Header */}
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-4xl md:text-5xl tracking-tighter font-medium mb-1 group-hover:text-zinc-300 transition-colors">
                  {capsule.title}
                </h3>
                <p className="text-[11px] font-bold text-white tracking-widest uppercase opacity-80 mt-2">
                  {capsule.subtitle.toLowerCase()}
                </p>
              </div>
              <span className="text-xs font-medium pt-2 text-zinc-300">
                {capsule.type}
              </span>
            </div>

            {/* Card Image */}
            <div className="flex justify-center items-center py-12 flex-grow">
              <div className="relative h-[280px] w-full flex justify-center items-center">
                <img
                  src={TEMP_IMAGE_URL}
                  alt={capsule.title}
                  className="h-full object-contain drop-shadow-2xl transform scale-[1.2] group-hover:scale-[1.25] transition-transform duration-500 ease-out"
                />
              </div>
            </div>

            {/* Card Footer */}
            <div className="border-t border-zinc-800 pt-5 mt-auto flex justify-between items-center">
              <div className="text-[11px] font-medium tracking-wide">
                <span className="text-zinc-400">target state: </span>
                <span className="font-bold">{capsule.targetState}</span>
              </div>
              <div className="flex items-center gap-4 text-[11px] font-medium tracking-wide">
                <div>
                  <span className="text-zinc-400">{capsule.metricLabel}: </span>
                  <span className="font-bold">{capsule.metricValue}</span>
                </div>
                <svg
                  className="w-3 h-3 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>
      <Showcases />
    </section>
  );
};

export default SofiCapsules;

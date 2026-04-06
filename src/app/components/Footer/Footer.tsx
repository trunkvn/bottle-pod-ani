"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const Footer = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !imageRef.current || !contentRef.current) return;

    // Timeline cho hiệu ứng scale ảnh theo scroll
    gsap.to(imageRef.current, {
      scale: 1.15,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });

    // Timeline cho hiệu ứng từng chữ cái trồi lên (Split Text Animation)
    const chars = contentRef.current.querySelectorAll(
      ".footer-char, .footer-dot",
    );

    gsap.fromTo(
      chars,
      { y: "150%", opacity: 0 },
      {
        y: "0%",
        opacity: 1,
        stagger: 0.01, // Trễ cực nhỏ giữa mỗi chữ cái tạo hiệu ứng sóng mượt
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: contentRef.current,
          start: "top 80%",
        },
      },
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  const footerItems = [
    { label: "purity of", main: "plants" },
    { label: "power of", main: "people" },
    { label: "preservation of", main: "planet" },
  ];

  // Hàm render split text cho từng từ
  const renderSplitText = (text: string, isMain: boolean) => {
    return text.split("").map((char, index) => (
      <span
        key={index}
        className={`footer-char inline-block ${isMain ? "transform translate-y-full" : ""}`}
      >
        {char === " " ? "\u00A0" : char}
      </span>
    ));
  };

  return (
    <footer className="relative w-full bg-white">
      {/* Section ảnh h-screen với hiệu ứng scale */}
      <div
        ref={sectionRef}
        className="relative w-full h-screen overflow-hidden"
      >
        <img
          ref={imageRef}
          src="https://www.sofihealth.com/_next/image?url=%2Fimages%2Fpod%2Fpod_in_sand.webp&w=2048&q=75"
          alt="Pod in sand"
          className="w-full h-full object-cover will-change-transform"
        />
      </div>

      {/* Section nội dung chữ bên dưới ảnh */}
      <div
        ref={contentRef}
        className="w-full py-40 px-10 flex flex-col items-center justify-center bg-white overflow-hidden"
      >
        <div className="flex flex-wrap items-center justify-center gap-x-6 md:gap-x-12 gap-y-12">
          {footerItems.map((item, index) => (
            <React.Fragment key={index}>
              <div className="flex flex-col items-center text-center">
                <span className="text-[10px] md:text-[12px] font-medium text-black tracking-widest mb-2 overflow-hidden block">
                  {renderSplitText(item.label, false)}
                </span>
                <h3 className="text-[8vw] md:text-[6vw] font-bold text-black leading-none overflow-hidden block">
                  {renderSplitText(item.main, true)}
                </h3>
              </div>

              {/* Dấu chấm ngăn cách giữa các từ, trừ từ cuối */}
              {index < footerItems.length - 1 && (
                <div className="hidden lg:flex items-center justify-center pt-6 overflow-hidden">
                  <div className="footer-dot w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-black"></div>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;

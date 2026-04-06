"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const Showcases = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef1 = useRef<HTMLHeadingElement>(null);
  const textRef2 = useRef<HTMLHeadingElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!textRef1.current || !textRef2.current || !sectionRef.current) return;

    const chars1 = textRef1.current.querySelectorAll(".char");

    // Timeline chính để xử lý tuần tự thay đổi text
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "+=300%", // Độ dài cuộn để diễn hoạt cảnh thay text
        scrub: 1.5,
        pin: true, // Ghim lại để text thay thế nhau tại chỗ
      },
    });

    // 1. "Thắp sáng" Text 1 (Grey -> White)
    tl.to(chars1, {
      color: "white",
      opacity: 1,
      stagger: 0.05,
      ease: "none",
    });

    // 2. Text 1 Scale Up & Fade Out
    tl.to(
      textRef1.current,
      {
        scale: 1.2,
        opacity: 0,
        filter: "blur(10px)",
        duration: 1,
        ease: "power2.inOut",
      },
      "+=0.3",
    );

    // 3. Text 2 Fade Up & In (Xuất hiện thay thế)
    tl.fromTo(
      textRef2.current,
      {
        y: 60,
        opacity: 0,
        scale: 0.9,
        filter: "blur(10px)",
      },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        filter: "blur(0px)",
        duration: 1.2,
        ease: "power3.out",
      },
      "-=0.6", // Bắt đầu khi text 1 đang fade out
    );

    // 4. Hiện subtext cuối cùng
    tl.fromTo(
      subtextRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6 },
      "-=0.2",
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  const text1 = "we learn across individual responses";
  // Bạn có thể đổi Text 2 này thành nội dung bạn muốn
  const text2 = "to curate personalized plant solutions";

  const renderSplitText = (text: string) => {
    return text.split(" ").map((word, wordIndex) => (
      <span
        key={wordIndex}
        className="inline-block whitespace-nowrap mr-[0.3em]"
      >
        {word.split("").map((char, charIndex) => (
          <span
            key={charIndex}
            className="char inline-block text-[#ccc] opacity-30 transition-colors"
          >
            {char}
          </span>
        ))}
      </span>
    ));
  };

  return (
    <div
      ref={sectionRef}
      className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden bg-transparent"
    >
      <div className="max-w-[1600px] w-full text-center relative px-10">
        {/* Layer Text 1 */}
        <h2
          ref={textRef1}
          className="text-[10vw] md:text-[6vw] font-bold leading-[1.1] md:leading-[0.9] tracking-[-0.01em] select-none"
        >
          {renderSplitText(text1)}
        </h2>

        {/* Layer Text 2 (Absolute để nằm cùng vị trí Text 1) */}
        <h2
          ref={textRef2}
          className="absolute inset-0 flex items-center justify-center text-[10vw] md:text-[6vw] font-bold leading-[1.1] md:leading-[0.9] tracking-[-0.01em] select-none opacity-0 pointer-events-none px-10"
        >
          <span className="text-white">{text2}</span>
        </h2>

        <p
          ref={subtextRef}
          className="text-[12px] md:text-[14px] font-medium text-white  tracking-[0.1em] mt-16 opacity-0"
        >
          and listen for signs of impact
        </p>
      </div>
    </div>
  );
};

export default Showcases;

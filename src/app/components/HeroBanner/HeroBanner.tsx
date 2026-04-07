import React, { useEffect, useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Logo from "@/app/icons/Logo";
import Settings from "@/app/icons/Settings";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface HeroBannerProps {
  isLoaded?: boolean;
}

const HeroBanner: React.FC<HeroBannerProps> = ({ isLoaded }) => {
  const topSectionRef = useRef<HTMLDivElement>(null);
  const topContentRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const bottomNavRef = useRef<HTMLDivElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const handRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!isLoaded) {
      gsap.set(
        [
          navRef.current,
          bottomNavRef.current,
          descRef.current,
          ".char-item",
          handRef.current,
        ],
        { opacity: 0 },
      );
    }
  }, [isLoaded]);

  useEffect(() => {
    if (!isLoaded) return;

    // Entrance Animation Timeline
    const isMobile = window.innerWidth < 768;
    const entranceTl = gsap.timeline({
      defaults: { ease: "power4.out", duration: 1.5 },
    });

    entranceTl
      .fromTo(
        navRef.current,
        {
          y: -100,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
        },
      )
      .fromTo(
        bottomNavRef.current,
        {
          y: 100,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
        },
        "<",
      );

    if (!isMobile) {
      // Desktop: bàn tay xuất hiện bình thường ở mốc 0.3s
      entranceTl.fromTo(
        handRef.current,
        {
          opacity: 0,
          y: 100,
          x: -50,
          scale: 0.97,
          rotate: 5,
        },
        {
          opacity: 1,
          y: 0,
          x: 0,
          scale: 1,
          rotate: 0,
          duration: 2.5,
          ease: "power4.out",
        },
        0.3,
      );
    }

    entranceTl
      .fromTo(
        ".char-item",
        {
          y: 400,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          stagger: 0.03,
          duration: 1.8,
          ease: "power4.out",
        },
        0.2,
      )
      .fromTo(
        descRef.current,
        {
          y: 30,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
        },
        ">-1",
      );

    if (isMobile) {
      // Mobile: Effect: text disappears
      entranceTl
        .to(
          ".char-item",
          {
            y: -100,
            opacity: 0,
            stagger: 0.02,
            duration: 1,
            ease: "power3.inOut"
          },
          "+=0.8" // Wait for 0.8s on screen before fading out
        )
        .to(
          descRef.current,
          {
            y: -30,
            opacity: 0,
            duration: 0.8,
            ease: "power3.inOut"
          },
          "<"
        )
        // Hand appears after text starts fading out
        .fromTo(
          handRef.current,
          {
            opacity: 0,
            y: 200,
            x: -50,
            scale: 0.95,
            rotate: 5,
          },
          {
            opacity: 1,
            y: 0,
            x: 0,
            scale: 1,
            rotate: 0,
            duration: 2.5,
            ease: "power4.out",
          },
          "-=0.5"
        );
    }

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: topSectionRef.current,
        start: "top top",
        end: "bottom top",
        pin: true,
        pinSpacing: false,
        scrub: true,
      },
    });

    if (topContentRef.current) {
      tl.to(
        topContentRef.current,
        {
          // 1. Translate 3D:
          y: "150px", // Vẫn trượt xuống một chút (trục Y)
          z: -300, // Phóng xa khỏi màn hình (trục Z âm), tạo cảm giác "thu nhỏ/chìm xuống"
          x: "20px", // Lệch nhẹ sang phải (trục X) để tạo sự bất đối xứng
          // 2. Rotate nhẹ:
          rotate: "-2deg",
          // 3. Hiệu ứng phụ:
          scale: 0.98, // Thu nhỏ lại một chút để bổ trợ cho Z-axis
          ease: "none", // Giữ sự mượt mà đồng đều khi scrub
        },
        0, // <--- Bắt đầu ở thời điểm 0 của timeline
      );
    }
    if (textRef.current) {
      tl.to(
        textRef.current,
        {
          y: "150px",
          ease: "none",
        },
        0, // <--- CŨNG bắt đầu ở thời điểm 0 (hoạt động đồng thời)
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [isLoaded]);

  return (
    <div
      ref={topSectionRef}
      className="relative w-full h-[100svh] z-0 overflow-hidden bg-[#f7f7f7]"
    >
      {/* Dynamic Glow Background */}
      <div className="absolute w-full h-full top-0 left-0">
        <nav
          ref={navRef}
          className="p-5 md:p-5 flex items-center justify-between w-full"
        >
          <div>
            <Logo />
          </div>
          <button>
            <Settings />
          </button>
        </nav>
        <div
          ref={textRef}
          className="mt-[60px] md:mt-[125px] ml-[20px] md:ml-[100px] pl-[10px] md:pl-[52px] flex items-start flex-col relative z-20 pointer-events-none"
        >
          <h1 className="font-medium text-[21vw] sm:text-[18vw] md:text-[280px] leading-[18vw] sm:leading-[15vw] md:leading-[260px] text-black tracking-[-0.04em] md:tracking-[-10px]">
            <div className="flex overflow-hidden">
              {"feel".split("").map((char, index) => (
                <span key={index} className="char-item inline-block">
                  {char}
                </span>
              ))}
            </div>
            <div className="flex overflow-hidden transform md:translate-y-[-40px]">
              {"better".split("").map((char, index) => (
                <span key={index} className="char-item inline-block">
                  {char}
                </span>
              ))}
            </div>
          </h1>
          <p
            ref={descRef}
            className="font-medium text-[14px] md:text-[15px] leading-[18px] text-[#121212] w-full max-w-[280px] md:max-w-[450px] ml-1 md:ml-5 mt-3 md:mt-0 transform translate-y-0 md:translate-y-[-25px]"
          >
            we have used plants for thousands of years in our search for better
            wellness— sofi is charting the future of plant-based remedies
          </p>
        </div>
      </div>
      <div
        ref={topContentRef}
        className="absolute w-[180%] sm:w-[120%] md:w-[1200px] bottom-0 z-[-1] right-[-30%] scale-[1.2] md:scale-100 sm:right-[-10%] md:right-[140px] pointer-events-none h-[65vh] md:h-[calc(100vh-40px)]"
      >
        <div ref={handRef} className="w-full h-full">
          <img src="/images/hand_white_pod.webp" alt="Hand White Pod Images" className="max-md:w-full max-md:h-full max-md:object-contain max-md:object-bottom" />
        </div>
      </div>

      <div
        ref={bottomNavRef}
        className="absolute bottom-0 w-full flex flex-col md:flex-row items-center justify-between p-5 pb-8 md:pb-5 gap-4 md:gap-0 z-30"
      >
        <div className="flex flex-wrap justify-center items-center gap-y-2 gap-x-2 md:gap-x-0">
          <span className="text-[12px] md:text-[14px] font-bold leading-[14px] text-[#121212]">
            purity of plants
          </span>
          <div className="w-[4px] h-[4px] rounded-full bg-[#121212] mx-1 md:mx-[6px]"></div>
          <span className="text-[12px] md:text-[14px] font-bold leading-[14px] text-[#121212]">
            power of people
          </span>
          <div className="w-[4px] h-[4px] rounded-full bg-[#121212] mx-1 md:mx-[6px]"></div>
          <span className="text-[12px] md:text-[14px] font-bold leading-[14px] text-[#121212]">
            preservation of planet
          </span>
        </div>
        <div className="flex items-center">
          <span className="text-[12px] md:text-[14px] font-bold leading-[14px] text-[#121212] flex items-center gap-1">
            scroll to explore
          </span>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;

"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Environment, Float, useGLTF, ContactShadows } from "@react-three/drei";

// Biến lưu trữ góc xoay Y để GSAP quản lý
const animState = { rotationY: 0 };

function WaterFlaskModel({ scale = 1 }: { scale?: number }) {
  const groupRef = useRef<THREE.Group>(null);

  // Tải model bình nước rỗng nền
  const { scene } = useGLTF("/models/32oz_water_flask.glb");

  useFrame(() => {
    if (groupRef.current) {
      // Chỉ xoay quanh trục Y cục bộ của bình
      groupRef.current.rotation.y = animState.rotationY;
    }
  });

  return (
    // Bọc nhóm ngoài để giữ độ nghiêng cố định (giống hình mẫu)
    <group rotation={[0, 0, -0.4]} scale={scale}>
      <group ref={groupRef}>
        <primitive
          object={scene}
          position={[0, -2, 0]} // Vị trí tâm xoay
        />
      </group>
    </group>
  );
}

// Gọi pre-load chống giật lúc load trang
if (typeof window !== "undefined") {
  useGLTF.preload("/models/32oz_water_flask.glb");
}

const BotteSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const blackBgRef = useRef<HTMLDivElement>(null); // Ref cho vòng tròn đen nở ra

  const bottlePodTextRef = useRef<HTMLDivElement>(null);
  // Nhóm Wrapper ẩn hiện theo Pha
  const phase1LeftRef = useRef<HTMLDivElement>(null);
  const phase1RightRef = useRef<HTMLDivElement>(null);
  const phase2LeftRef = useRef<HTMLDivElement>(null);
  const phase2RightRef = useRef<HTMLDivElement>(null);

  // Các ref phụ trách cụm Mạch tả bên Trái (Top Left)
  const topLeftLineRef = useRef<HTMLDivElement>(null);
  const tlIconRef = useRef<HTMLDivElement>(null);
  const tlTitleRef = useRef<HTMLHeadingElement>(null);
  const tlDescRef = useRef<HTMLParagraphElement>(null);

  // Các ref phụ trách cụm Mạch tả bên Phải (Bottom Right)
  const bottomRightLineRef = useRef<HTMLDivElement>(null);
  const brIconRef = useRef<HTMLDivElement>(null);
  const brTitleRef = useRef<HTMLHeadingElement>(null);
  const brDescRef = useRef<HTMLParagraphElement>(null);

  // Các ref phụ trách cụm Pha 2 Trái (Top Left)
  const p2LeftLineRef = useRef<HTMLDivElement>(null);
  const p2LeftIconRef = useRef<HTMLDivElement>(null);
  const p2LeftTitleRef = useRef<HTMLHeadingElement>(null);
  const p2LeftDescRef = useRef<HTMLParagraphElement>(null);

  // Các ref phụ trách cụm Pha 2 Phải (Bottom Right)
  const p2RightLineRef = useRef<HTMLDivElement>(null);
  const p2RightIconRef = useRef<HTMLDivElement>(null);
  const p2RightTitleRef = useRef<HTMLHeadingElement>(null);
  const p2RightDescRef = useRef<HTMLParagraphElement>(null);

  // Các ref phụ trách phần Kết (Sofi Capsules) sau khi nhả pin
  const finalSectionRef = useRef<HTMLDivElement>(null);
  const finalLineRef = useRef<HTMLDivElement>(null);
  const finalTitleRef = useRef<HTMLHeadingElement>(null);

  // State quản lý scale cho model 3D tuỳ theo thiết bị
  const [modelScale, setModelScale] = React.useState(1);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 450) {
        setModelScale(0.65); // Rất nhỏ cho điện thoại hẹp
      } else if (width < 640) {
        setModelScale(0.75); // Mobile thông thường
      } else if (width < 768) {
        setModelScale(0.85); // Tablet nhỏ
      } else {
        setModelScale(1); // Desktop
      }
    };
    
    // Gọi ngay lần đầu
    handleResize(); 
    // Theo dõi resize
    window.addEventListener("resize", handleResize);

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=850%", // Rút ngắn tổng độ dài cuộn để tăng tốc độ xuất hiện
        pin: true,
        scrub: true,
      },
    });

    // Hiệu ứng làn sóng trồi lên cho từng chữ cái ĐƯỢC KÍCH HOẠT KHI CHẠM ĐẾN KHỐI (Không scrub)
    // if (textRef.current) {
    //   const letters = textRef.current.querySelectorAll(".hero-letter");
    //   gsap.fromTo(
    //     letters,
    //     { y: "150%", opacity: 0 },
    //     {
    //       y: "0%",
    //       opacity: 1,
    //       stagger: 0.05,
    //       duration: 0.85,
    //       ease: "power4.out",
    //       scrollTrigger: {
    //         trigger: containerRef.current,
    //         start: "top 95%", // Kích hoạt khi cạnh trên block chạm ngưỡng 80% màn hình
    //       },
    //     },
    //   );
    // }

    // 1. Chữ to bản trượt ngang từ trái qua phải khi SCROLL (Tạo delay 0.3 để làn sóng diễn xong mới trượt)
    tl.fromTo(
      textRef.current,
      { x: "10vw" },
      { x: "-150vw", ease: "none", duration: 1.2 },
      0.2,
    );

    // 2. Bình nước quay liên tục suốt thời lượng dài
    tl.fromTo(
      animState,
      { rotationY: 0 },
      { rotationY: Math.PI * 8, ease: "none", duration: 4.0 },
      0,
    );

    // 3. Hiệu ứng: Vòng tròn bóng đen nổ bùng ra lấp đầy màn hình
    tl.fromTo(
      blackBgRef.current,
      { scale: 0 },
      { scale: 50, duration: 0.8, ease: "power2.inOut" },
      0.52,
    );

    // 4. Khi rạp đã ngập bóng đêm (Khoảng mốc 1.25), thả chữ Bottle Pod vào
    tl.fromTo(
      bottlePodTextRef.current,
      { x: "100vw" },
      { x: "-120vw", ease: "none", duration: 0.6 }, // Giảm thời lượng xuống 0.6 để lướt vèo qua rất nhanh
      0.95,
    );

    // 5. Trình tự xuất hiện Nhảy múa LỚP LANG ở Lề TRÁI (Top Left)
    tl.fromTo(
      tlIconRef.current,
      { y: 25, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.3, ease: "power2.out" },
      1.35,
    );
    tl.fromTo(
      topLeftLineRef.current,
      { scaleX: 0 },
      { scaleX: 1, duration: 0.4, ease: "power2.out" },
      1.45,
    );
    tl.fromTo(
      tlTitleRef.current,
      { y: 25, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.3, ease: "power2.out" },
      1.55,
    );
    tl.fromTo(
      tlDescRef.current,
      { y: 25, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.3, ease: "power2.out" },
      1.65,
    );

    // 6. Trình tự xuất hiện vòng lặp nối tiếp Lề PHẢI (Bottom Right)
    tl.fromTo(
      brIconRef.current,
      { y: 25, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.3, ease: "power2.out" },
      1.35,
    );
    tl.fromTo(
      bottomRightLineRef.current,
      { scaleX: 0 },
      { scaleX: 1, duration: 0.4, ease: "power2.out" },
      1.45,
    );
    tl.fromTo(
      brTitleRef.current,
      { y: 25, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.3, ease: "power2.out" },
      1.55,
    );
    tl.fromTo(
      brDescRef.current,
      { y: 25, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.3, ease: "power2.out" },
      1.65,
    );

    // 7. CHO BAY MÀU PHA 1 (Dấu nhịp đẩy nhanh hơn ở mốc 1.85)
    tl.to(
      [phase1LeftRef.current, phase1RightRef.current],
      { y: -40, opacity: 0, duration: 0.4, ease: "power2.in" },
      1.85,
    );

    // 8. KHAI MÀN PHA 2 (Mốc 2.05) - Stagger y hệt Pha 1 nhưng xảy ra sớm hơn
    tl.fromTo(
      p2LeftIconRef.current,
      { y: 25, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.3, ease: "power2.out" },
      2.05,
    );
    tl.fromTo(
      p2LeftLineRef.current,
      { scaleX: 0 },
      { scaleX: 1, duration: 0.3, ease: "power2.out" },
      2.15,
    );
    tl.fromTo(
      p2LeftTitleRef.current,
      { y: 25, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.3, ease: "power2.out" },
      2.3,
    );
    tl.fromTo(
      p2LeftDescRef.current,
      { y: 25, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.3, ease: "power2.out" },
      2.4,
    );

    tl.fromTo(
      p2RightIconRef.current,
      { y: 25, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.3, ease: "power2.out" },
      2.15,
    );
    tl.fromTo(
      p2RightLineRef.current,
      { scaleX: 0 },
      { scaleX: 1, duration: 0.3, ease: "power2.out" },
      2.25,
    );
    tl.fromTo(
      p2RightTitleRef.current,
      { y: 25, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.3, ease: "power2.out" },
      2.4,
    );
    tl.fromTo(
      p2RightDescRef.current,
      { y: 25, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.3, ease: "power2.out" },
      2.5,
    );

    // 9. Bỏ hiệu ứng bay màu của Phase 2, để nó KHÔNG mất đi khi nền trắng xuất hiện.
    // mix-blend-difference trên wrapper sẽ tự động lo việc đổi màu khi nền đen rút lại

    // 10. RÚT BÓNG ĐEN LẠI, TRẢ LẠI MÀU TRẮNG SÁNG TOÀN CẢNH (Mốc 3.0)
    tl.to(
      blackBgRef.current,
      { scale: 0, duration: 0.8, ease: "power2.inOut" },
      3.0,
    );

    // ScrollTrigger riêng biệt cho phần kết, tự động phát khi cuộn qua (không scrub)
    if (finalSectionRef.current) {
      const texts = finalSectionRef.current.querySelectorAll(".final-desc");
      const finalTl = gsap.timeline({
        scrollTrigger: {
          trigger: finalSectionRef.current,
          start: "top 80%", // Bắt đầu khi khối lọt vào 20% cạnh viền dưới màn hình
          once: true, // Chỉ diễn 1 lần duy nhất
        },
      });

      finalTl
        .fromTo(
          finalLineRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 1.2, ease: "power3.inOut" },
        )
        .fromTo(
          finalTitleRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" },
          "-=0.6",
        )
        .fromTo(
          texts,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power2.out",
            stagger: 0.15,
          },
          "-=0.4",
        );
    }

    return () => {
      window.removeEventListener("resize", handleResize);
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section className="relative w-full bg-[#f3f3f3]">
      {/* --- KHỐI 3D SẼ BỊ GHIM LẠI BỞI GSAP CHẠY THEO SCROLL --- */}
      <div
        ref={containerRef}
        className="relative z-10 w-full h-screen flex items-center justify-center overflow-hidden bg-[#f3f3f3] bg-transition"
      >
        {/* --- LAYER 1: CHỮ KHỔNG LỒ CHẠY NGANG (Nằm dưới đáy) --- */}
        <div className="absolute z-10 w-full pointer-events-none flex items-center justify-center h-full">
          <h1
            ref={textRef}
            className="whitespace-nowrap text-[18vw] font-bold text-black tracking-tighter"
            style={{ willChange: "transform" }}
          >
            {"it all starts with a".split("").map((char, index) => (
              <span key={index} className="hero-letter inline-block">
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </h1>
        </div>

        {/* --- LAYER HIỆU ỨNG: VÒNG TRÒN ĐEN NỞ TO NUỐT TRỌN NỀN --- */}
        {/* Z-15 để nó đè lên chữ đầu tiên nhưng nằm dưới mảng chữ thứ 2 */}
        <div
          ref={blackBgRef}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[10vw] h-[10vw] bg-black rounded-full z-[15] pointer-events-none scale-0"
        />

        {/* --- LAYER 1.5: CHỮ BOTTLE POD PHÁT QUANG (Sau khi nền đen) --- */}
        <div className="absolute z-[16] w-full pointer-events-none flex items-center justify-center h-full text-white">
          <h1
            ref={bottlePodTextRef}
            className="whitespace-nowrap text-[22vw] font-bold tracking-tighter"
            style={{ willChange: "transform" }}
          >
            Bottle Pod
          </h1>
        </div>

        {/* --- PHASE 1: KHỐI DESCRIPTION BÊN TRÁI PHÍA TRÊN --- */}
        <div
          ref={phase1LeftRef}
          className="absolute top-[8%] md:top-[20%] left-[4%] md:left-[8%] w-[85vw] md:w-[350px] z-[30] text-white flex flex-col items-start pointer-events-none"
        >
          {/* Icon Pin Mini */}
          <div
            ref={tlIconRef}
            className="w-[18px] h-[26px] border-[2px] border-white rounded-[3px] relative mb-3 ml-1 opacity-0 -translate-y-4"
          >
            <div className="absolute -top-[4px] left-[3px] w-[8px] h-[4px] bg-white rounded-t-[1px]" />
            <div className="absolute bottom-[2px] left-[2px] w-[10px] h-[6px] bg-white rounded-[1px]" />
          </div>
          {/* Line rút dài từ phải sang trái */}
          <div
            ref={topLeftLineRef}
            className="w-full md:w-[32vw] hidden md:block lg:w-[35vw] xl:w-[38vw] h-[1px] bg-[#555] relative origin-right scale-x-0"
          >
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-1 bg-[#ccc] rounded-full" />
          </div>
          {/* Khối Text độc lập */}
          <div className="mt-4 flex flex-col items-start">
            <h3
              ref={tlTitleRef}
              className="text-[2.25rem] md:text-[3rem] font-medium tracking-tight mb-2 opacity-0"
            >
              long life
            </h3>
            <p
              ref={tlDescRef}
              className="text-[13px] md:text-[15px] font-medium leading-snug text-white max-w-[290px] opacity-0"
            >
              you can use your sofi pod for a week between charges, and it takes
              about one hour to recharge fully with any usb-c cable
            </p>
          </div>
        </div>

        {/* --- PHASE 1: KHỐI DESCRIPTION BÊN PHẢI PHÍA DƯỚI --- */}
        <div
          ref={phase1RightRef}
          className="absolute bottom-[8%] md:bottom-[12%] right-[4%] md:right-[8%] w-[85vw] md:w-[350px] z-[30] text-white flex flex-col items-end text-right pointer-events-none"
        >
          {/* Icon Smart Pod Mini */}
          <div
            ref={brIconRef}
            className="w-[26px] h-[26px] border-[2px] border-white rounded-full relative mb-3 mr-1 flex items-center justify-center opacity-0 -translate-y-4"
          >
            <div className="w-2 h-2 bg-white rounded-full" />
          </div>
          {/* Line rút dài từ trái sang phải */}
          <div
            ref={bottomRightLineRef}
            className="w-full md:w-[32vw]  hidden md:block lg:w-[35vw] xl:w-[38vw] h-[1px] bg-[#555] relative origin-left scale-x-0"
          >
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-1 bg-[#ccc] rounded-full" />
          </div>
          {/* Khối Text độc lập */}
          <div className="mt-4 flex flex-col items-end">
            <h3
              ref={brTitleRef}
              className="text-[2.25rem] md:text-[3rem] font-medium tracking-tight mb-2 opacity-0"
            >
              smart pod
            </h3>
            <p
              ref={brDescRef}
              className="text-[13px] md:text-[15px] font-medium leading-snug text-white max-w-[290px] opacity-0"
            >
              intelligently crafted to distribute the exact amount needed for
              your perfect rest without missing a beat.
            </p>
          </div>
        </div>

        {/* ================================================== */}
        {/* ==================== PHA TỪ TỪ ===================== */}
        {/* ================================================== */}

        {/* --- PHASE 2: KHỐI DESCRIPTION BÊN TRÁI PHÍA TRÊN --- */}
        <div
          ref={phase2LeftRef}
          className="absolute top-[8%] md:top-[20%] left-[4%] md:left-[8%] w-[85vw] md:w-[350px] z-[30] text-white mix-blend-difference flex flex-col items-start pointer-events-none"
        >
          {/* Icon Leaf Mini */}
          <div
            ref={p2LeftIconRef}
            className="w-[24px] h-[24px] border-[2px] border-white rounded-[6px] relative mb-3 ml-1 opacity-0 -translate-y-4 overflow-hidden flex items-center justify-center"
          >
            <div className="w-2 h-3 border-b-2 border-r-2 border-white transform rotate-45 -translate-y-[2px]" />
          </div>
          {/* Line rút dài từ phải sang trái */}
          <div
            ref={p2LeftLineRef}
            className="w-full md:w-[32vw]  hidden md:block lg:w-[35vw] xl:w-[38vw] h-[1px] bg-[#555] relative origin-right scale-x-0"
          >
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-1 bg-[#ccc] rounded-full" />
          </div>
          {/* Khối Text */}
          <div className="mt-4 flex flex-col items-start">
            <h3
              ref={p2LeftTitleRef}
              className="text-[2.25rem] md:text-[3rem] font-medium tracking-tight mb-2 opacity-0"
            >
              eco friendly
            </h3>
            <p
              ref={p2LeftDescRef}
              className="text-[13px] md:text-[15px] font-medium leading-snug text-white max-w-[290px] opacity-0"
            >
              crafted entirely from premium ocean-bound plastics and endlessly
              recyclable materials to save our planet.
            </p>
          </div>
        </div>

        {/* --- PHASE 2: KHỐI DESCRIPTION BÊN PHẢI PHÍA DƯỚI --- */}
        <div
          ref={phase2RightRef}
          className="absolute bottom-[8%] md:bottom-[12%] right-[4%] md:right-[8%] w-[85vw] md:w-[350px] z-[30] text-white mix-blend-difference flex flex-col items-end text-right pointer-events-none"
        >
          {/* Icon Shield Mini */}
          <div
            ref={p2RightIconRef}
            className="w-[24px] h-[26px] border-[2px] border-white rounded-b-full rounded-t-[4px] relative mb-3 mr-1 flex items-center justify-center opacity-0 -translate-y-4"
          >
            <div className="w-1.5 h-3 bg-white rounded-full" />
          </div>
          {/* Line rút dài từ trái sang phải */}
          <div
            ref={p2RightLineRef}
            className="w-full md:w-[32vw]  hidden md:block lg:w-[35vw] xl:w-[38vw] h-[1px] bg-[#555] relative origin-left scale-x-0"
          >
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-1 bg-[#ccc] rounded-full" />
          </div>
          {/* Khối Text */}
          <div className="mt-4 flex flex-col items-end">
            <h3
              ref={p2RightTitleRef}
              className="text-[2.25rem] md:text-[3rem] font-medium tracking-tight mb-2 opacity-0"
            >
              leak proof
            </h3>
            <p
              ref={p2RightDescRef}
              className="text-[13px] md:text-[15px] font-medium leading-snug text-white max-w-[290px] opacity-0"
            >
              precision-engineered seals ensure your gear stays completely dry
              no matter how turbulent the journey.
            </p>
          </div>
        </div>

        {/* --- LAYER 2: MOÂ HÌNH 3D NẰM CÙNG LÚC GIỮA CHỮ VÀ NỀN --- */}
        <div className="absolute inset-0 z-20 pointer-events-none">
          <Canvas camera={{ position: [0, 0, 6], fov: 45 }} shadows>
            <Environment
              files="/textures/poly_haven_studio_1k.hdr"
              background={false}
            />
            <ambientLight intensity={0.5} />
            <directionalLight position={[5, 10, 5]} intensity={1} castShadow />

            {/* Làm bình trôi bồng bềnh nhẹ mượt mắt */}
            <Float speed={2} rotationIntensity={0.05} floatIntensity={0.1}>
              <WaterFlaskModel scale={modelScale} />
            </Float>
          </Canvas>
        </div>
      </div>

      {/* --- PHẦN OUTRO: SOFI CAPSULES (Cuộn bình thường, xuất hiện sau block 3D) --- */}
      <div
        ref={finalSectionRef}
        className="w-full px-[4%] md:px-[8%] py-16 md:py-32 flex flex-col justify-start z-10 relative"
      >
        {/* Thanh kẻ ngang */}
        <div
          ref={finalLineRef}
          className="w-full h-[1px] origin-left mb-8 md:mb-12"
        />

        {/* Khối nội dung chia cột */}
        <div className="flex flex-col md:flex-row justify-between w-full h-full gap-8">
          <div className="w-full md:w-[35%]">
            <h4
              ref={finalTitleRef}
              className="text-black text-[15px] md:text-[17px] font-medium tracking-tight"
            >
              sofi capsules //
            </h4>
          </div>

          <div className="w-full md:w-[60%] lg:w-[45%] flex flex-col gap-6 md:gap-8">
            <p className="final-desc text-black text-[14px] md:text-[15px] font-medium leading-[1.6]">
              we have two types of natural formulations. plant remedies you
              spray to swallow, where impact is felt within 10 days. and
              functional fragrances that you spray like a perfume, activating
              instantly to boost your mood.
            </p>
            <p className="final-desc text-black text-[14px] md:text-[15px] font-medium leading-[1.6]">
              we reviewed hundreds of papers to select the best plants known for
              their scientific + therapeutic potential to naturally improve
              sleep & calm.
            </p>
            <p className="final-desc text-black text-[14px] md:text-[15px] font-medium leading-[1.6]">
              and we work closely with herbalists, conservationists & botanic
              gardens to ensure the quality and sustainability of all our
              plants.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BotteSection;

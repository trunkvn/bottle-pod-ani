"use client";

import React, { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  Environment,
  OrbitControls,
  Float,
  useGLTF,
  Lightformer,
  ContactShadows,
} from "@react-three/drei";
import { Bloom, EffectComposer } from "@react-three/postprocessing";

// Trạng thái giữ biến góc xoay (bao gồm độ nghiêng trục X để vệt sáng quét qua bình)
const animState = { rotationY: 0 };

function SprayBottleModel() {
  const groupRef = useRef<THREE.Group>(null);

  // Tải model tử folder public/models/scene.gltf
  const { scene } = useGLTF("/models/body_spray_perfume.glb");

  // Vòng lặp cập nhật liên tục giá trị xoay của model theo biến chạy animState của GSAP
  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y = animState.rotationY;
    }
  });

  // Bạn có thể chỉnh scale hoặc position tại đây cho vừa ý
  return (
    <group ref={groupRef}>
      <primitive
        object={scene}
        scale={23} // Tăng scale lên mạnh để nó to ra do kích thước gốc của model nhỏ
        position={[0, -1.8, 0]} // hạ nhẹ xuống để đứng giữa khung hình
        rotation={[0, 0, 0]}
      />
    </group>
  );
}

// Pre-load file GLTF để tránh tình trạng hiển thị bị giật (popping) lúc ban đầu
if (typeof window !== "undefined") {
  useGLTF.preload("/models/body_spray_perfume.glb");
}

export default function IntroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const maskRef = useRef<HTMLDivElement>(null);
  const modelWrapperRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null); // Thêm ref cho khối Text
  const bgRef = useRef<HTMLDivElement>(null); // Nền vàng nằm sau mask
  const charRefs = useRef<(HTMLSpanElement | null)[]>([]);

  charRefs.current = []; // reset mảng sau mỗi lần render
  const textString =
    "sofi measures the impact of plants to improve the way we feel & sleep";

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=400%", // Tăng dải cuộn lên 4 để chứa đủ 4 pha hiệu ứng
        pin: true,
        scrub: true,
      },
    });

    // Pha 1: Từng chữ cái sáng lên theo stagger
    tl.to(charRefs.current, {
      opacity: 1,
      stagger: 0.1,
      duration: 1,
      ease: "none",
    });

    // Pha 2: Scroll tiếp -> Chữ scale bự nhẹ lên và chìm vào bóng đêm (biến mất)
    tl.to(textRef.current, {
      scale: 1.15,
      opacity: 0,
      duration: 1,
      ease: "power2.in",
    });

    // Pha 3: Cuộn tiếp -> Lưới Mask phình to tràn màn hình (như ban đầu đã luôn hiển thị)
    tl.fromTo(
      maskRef.current,
      {
        width: "400px",
        height: "700px",
        borderRadius: "500px",
      },
      {
        width: "100vw",
        height: "230vh",
        borderRadius: "0px",
        duration: 2,
        ease: "power2.inOut",
      },
    );

    // Pha 4: Làm sáng từ từ nền vàng tĩnh bên trong (như thể xoá bỏ lớp che tối #151515)
    tl.fromTo(
      bgRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.5, ease: "power2.inOut" },
      "<", // Chạy cùng lúc với việc phình to Mask
    );

    // Pha 5: Đợi Mask phình to ra và bật đèn vàng xong xuôi, LÚC NÀY Chai 3D mới được trồi lên mượt mà
    tl.fromTo(
      modelWrapperRef.current,
      { y: "100vh" },
      {
        y: "0vh",
        duration: 2, // Kéo dài ra xíu để thấy độ uyển chuyển
        ease: "power2.out",
      },
      // Đã xoá dấu "<" ở đây để GSAP tự động chạy Nối Tiếp (chờ phình Mask xong mới chạy đoạn này)
    );

    // Đồng thời quay chai CÙNG LÚC với Pha 5
    tl.fromTo(
      animState,
      {
        rotationY: 0,
      },
      {
        rotationY: Math.PI * 4,
        duration: 2,
        ease: "power2.out",
      },
      "<", // Bắt buộc chạy song song với lệnh đẩy Chai lên ngay phía trên
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative z-10 w-full h-screen bg-black flex items-center justify-center overflow-hidden"
    >
      {/* Lớp hiển thị dòng chữ mờ ảo trước khi ra Mask */}
      <div
        ref={textRef}
        className="absolute z-20 flex flex-col items-center justify-center text-center w-full px-4 pointer-events-none"
      >
        <h2 className="text-4xl md:text-5xl lg:text-7xl font-medium tracking-tight max-w-5xl mx-auto leading-tight">
          {textString.split(" ").map((word, wIdx) => (
            <span key={wIdx} className="inline-block mr-3 mb-2">
              {word.split("").map((char, cIdx) => (
                <span
                  key={cIdx}
                  ref={(el) => {
                    if (el) charRefs.current.push(el);
                  }}
                  className="opacity-20 text-white"
                >
                  {char}
                </span>
              ))}
            </span>
          ))}
        </h2>
      </div>

      <div
        ref={maskRef}
        className="relative overflow-hidden bg-[#151515] flex items-center justify-center pointer-events-auto"
        style={{
          width: "400px",
          height: "700px",
          borderRadius: "500px",
        }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100vw] h-[100vh]">
          {/* Lớp nền vàng ngà tĩnh, nằm chìm bên trong, làm sáng dần để xoá bỏ hiện diện mask tối màu */}
          <div
            ref={bgRef}
            className="absolute inset-0 bg-[#eeafc5] opacity-0"
          />

          <div
            ref={modelWrapperRef}
            className="w-full h-full flex flex-col items-center justify-center relative z-10"
          >
            <Canvas
              camera={{ position: [0, 0, 8], fov: 35 }}
              className="w-full h-full pointer-events-none"
              shadows
            >
              {/* Vùng phản chiếu bằng file HDR tải tĩnh từ máy */}
              <Environment
                files="/textures/poly_haven_studio_1k.hdr"
                background={false}
              />
              <ambientLight intensity={0.2} />
              <Float speed={2} rotationIntensity={0} floatIntensity={0.1}>
                <SprayBottleModel />
              </Float>

              <ContactShadows
                position={[0, -2.5, 0]}
                opacity={0.5}
                scale={10}
                blur={2}
              />

              {/* <OrbitControls enableZoom={false} enablePan={false} /> */}
            </Canvas>
          </div>
        </div>
      </div>
    </div>
  );
}

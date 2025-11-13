import React, { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import bean1 from "../assets/bean1.png";
import bean2 from "../assets/bean2.png";
import bean3 from "../assets/bean3.png";
import steam from "../assets/steam-loop.png";

gsap.registerPlugin(ScrollTrigger);

const FloatingBeans = () => {
  useEffect(() => {
    // 🌿 Floating Motion (gentle loop)
    gsap.utils.toArray(".bean").forEach((bean, i) => {
      gsap.to(bean, {
        y: "+=30",
        x: i % 2 === 0 ? "+=15" : "-=15",
        rotation: i % 2 === 0 ? 20 : -20,
        duration: 3 + i,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });
    });

    // 💨 Floating Steam Slow Upward
    gsap.to(".steam", {
      y: -40,
      opacity: 0.8,
      duration: 6,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    // 🎯 Scroll-based parallax depth
    gsap.to(".bean", {
      yPercent: 10,
      ease: "none",
      scrollTrigger: { scrub: true },
    });
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-[5]">
      {/* 🫘 Floating Beans */}
      <img
        src={bean1}
        alt="bean"
        className="bean absolute top-[15%] left-[10%] w-[60px] opacity-80"
      />
      <img
        src={bean2}
        alt="bean"
        className="bean absolute top-[30%] right-[15%] w-[80px] opacity-75"
      />
      <img
        src={bean3}
        alt="bean"
        className="bean absolute bottom-[20%] left-[25%] w-[70px] opacity-70"
      />

      {/* ☁️ Steam Overlay */}
      <img
        src={steam}
        alt="steam"
        className="steam absolute bottom-[15%] right-[40%] w-[200px] opacity-90"
      />
    </div>
  );
};

export default FloatingBeans;


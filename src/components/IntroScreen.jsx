import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import logo from "../assets/starbucks-logo.png";

const IntroScreen = ({ onFinish }) => {
  const introRef = useRef(null);
  const logoRef = useRef(null);
  const textRef = useRef(null);
  const overlayRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      defaults: { ease: "power3.inOut" },
      onComplete: () => {
        if (onFinish) onFinish(); // remove intro after animation completes
      },
    });

    // 🌿 Step 1: Fade in intro background
    tl.fromTo(
      introRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.8, ease: "power2.out" }
    )

      // ☕ Step 2: Logo scale-in with glow
      .fromTo(
        logoRef.current,
        { scale: 0, opacity: 0, filter: "blur(8px)" },
        {
          scale: 1,
          opacity: 1,
          filter: "blur(0px)",
          duration: 1.2,
          ease: "elastic.out(1, 0.6)",
        }
      )

      // 🌟 Step 3: Text letter spacing animation
      .fromTo(
        textRef.current,
        { opacity: 0, letterSpacing: "20px" },
        { opacity: 1, letterSpacing: "2px", duration: 1 },
        "-=0.8"
      )

      // 💫 Step 4: Subtle logo pulse for realism
      .to(logoRef.current, {
        scale: 1.1,
        duration: 0.8,
        yoyo: true,
        repeat: 1,
        ease: "power1.inOut",
      })

      // 🌈 Step 5: Fade out text & logo together
      .to([logoRef.current, textRef.current], {
        opacity: 0,
        duration: 0.8,
        ease: "power2.inOut",
      })

      // 🌌 Step 6: Reveal page with overlay wipe
      .to(
        overlayRef.current,
        {
          scaleY: 0,
          transformOrigin: "top",
          duration: 1,
          ease: "expo.inOut",
        },
        "-=0.3"
      )

      // 🪶 Step 7: Fade out intro container
      .to(introRef.current, {
        opacity: 0,
        duration: 0.5,
        ease: "power2.inOut",
      });
  }, [onFinish]);

  return (
    <div
      ref={introRef}
      className="fixed inset-0 z-[9999] bg-green-800 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* 🌈 Overlay for exit wipe effect */}
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-green-900 origin-top scale-y-100"
      ></div>

      {/* ☕ Starbucks Logo */}
      <img
        ref={logoRef}
        src={logo}
        alt="Starbucks Logo"
        className="relative w-24 h-24 md:w-32 md:h-32 drop-shadow-[0_0_30px_#00ff9d80]"
      />

      {/* 🌿 Starbucks Text */}
      <h1
        ref={textRef}
        className="relative text-white text-3xl md:text-4xl font-bold mt-6 tracking-widest"
      >
        Starbucks
      </h1>
      <p className="text-gray-200 mt-3 text-sm animate-pulse">
        Brewing your experience...
      </p>
    </div>
  );
};

export default IntroScreen;

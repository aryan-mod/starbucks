import React, { useEffect, useRef } from "react";
import gsap from "gsap";

const CursorGlow = () => {
  const cursorRef = useRef(null);
  const auraRef = useRef(null);

  useEffect(() => {
    // skip on mobile
    if (window.innerWidth < 768) return;

    const cursor = cursorRef.current;
    const aura = auraRef.current;
    document.body.style.cursor = "none"; // hide default cursor

    // smoother mouse follower
    const moveCursor = (e) => {
      const { clientX, clientY } = e;

      // main cursor
      gsap.to(cursor, {
        x: clientX,
        y: clientY,
        duration: 0.18,
        ease: "power3.out",
      });

      // trailing aura
      gsap.to(aura, {
        x: clientX,
        y: clientY,
        duration: 0.7,
        ease: "power2.out",
      });
    };

    window.addEventListener("mousemove", moveCursor);

    // hover animation for interactive elements (with proper cleanup)
    const hoverTargets = Array.from(
      document.querySelectorAll("button, a, .hoverable")
    );

    const listeners = [];

    hoverTargets.forEach((el) => {
      const handleEnter = () => {
        gsap.to(cursor, {
          scale: 2.5,
          background:
            "radial-gradient(circle, rgba(255,255,255,0.95) 0%, #00c97a 80%)",
          boxShadow: "0 0 30px #00e08f",
          duration: 0.4,
          ease: "power2.out",
        });
        gsap.to(aura, { opacity: 0.28, duration: 0.3 });
      };

      const handleLeave = () => {
        gsap.to(cursor, {
          scale: 1,
          background: "radial-gradient(circle, #00a86b 0%, #004d2b 80%)",
          boxShadow: "0 0 15px #007a46",
          duration: 0.4,
          ease: "power2.out",
        });
        gsap.to(aura, { opacity: 0.6, duration: 0.3 });
      };

      el.addEventListener("mouseenter", handleEnter);
      el.addEventListener("mouseleave", handleLeave);
      listeners.push({ el, handleEnter, handleLeave });
    });

    return () => {
      document.body.style.cursor = "auto";
      window.removeEventListener("mousemove", moveCursor);
      listeners.forEach(({ el, handleEnter, handleLeave }) => {
        el.removeEventListener("mouseenter", handleEnter);
        el.removeEventListener("mouseleave", handleLeave);
      });
    };
  }, []);

  return (
    <>
      {/* ✨ Main cursor */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-6 h-6 rounded-full 
                   bg-gradient-to-br from-[#00a86b] to-[#004d2b]
                   shadow-[0_0_15px_#00b377] pointer-events-none z-[9999]
                   translate-x-[-50%] translate-y-[-50%] mix-blend-difference"
      ></div>

      {/* ☁️ Aura / Coffee Steam effect */}
      <div
        ref={auraRef}
        className="fixed top-0 left-0 w-[120px] h-[120px] rounded-full 
                   bg-green-300/20 blur-3xl opacity-60 pointer-events-none z-[9998]
                   translate-x-[-50%] translate-y-[-50%]"
      ></div>
    </>
  );
};

export default CursorGlow;

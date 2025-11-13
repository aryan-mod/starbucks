import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const CursorGlow = () => {
  const cursorRef = useRef(null);
  const auraRef = useRef(null);
  const sparklesRef = useRef([]);
  const [sparkles, setSparkles] = useState([]);

  useEffect(() => {
    // skip on mobile
    if (window.innerWidth < 768) return;

    const cursor = cursorRef.current;
    const aura = auraRef.current;
    document.body.style.cursor = "none";

    // Sparkle trail effect
    let sparkleId = 0;
    const createSparkle = (x, y) => {
      const id = sparkleId++;
      setSparkles((prev) => [...prev, { id, x, y }]);
      setTimeout(() => {
        setSparkles((prev) => prev.filter((s) => s.id !== id));
      }, 800);
    };

    let lastSparkleTime = 0;
    const moveCursor = (e) => {
      const { clientX, clientY } = e;

      // main cursor with bounce
      gsap.to(cursor, {
        x: clientX,
        y: clientY,
        duration: 0.15,
        ease: "power3.out",
      });

      // trailing aura with elastic feel
      gsap.to(aura, {
        x: clientX,
        y: clientY,
        duration: 0.8,
        ease: "elastic.out(1, 0.3)",
      });

      // Create sparkles occasionally
      const now = Date.now();
      if (now - lastSparkleTime > 80) {
        createSparkle(clientX, clientY);
        lastSparkleTime = now;
      }
    };

    window.addEventListener("mousemove", moveCursor);

    // Pulsing animation for cursor
    gsap.to(cursor, {
      scale: 1.1,
      duration: 1.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    // Rotating animation for aura
    gsap.to(aura, {
      rotation: 360,
      duration: 8,
      repeat: -1,
      ease: "none",
    });

    const hoverTargets = Array.from(
      document.querySelectorAll("button, a, .hoverable")
    );

    const listeners = [];

    hoverTargets.forEach((el) => {
      const handleEnter = () => {
        gsap.to(cursor, {
          scale: 2.8,
          background:
            "radial-gradient(circle, rgba(255,255,255,0.98) 0%, #00c97a 70%)",
          boxShadow: "0 0 40px #00ff9d, 0 0 60px rgba(0,201,122,0.5)",
          duration: 0.35,
          ease: "back.out(2)",
        });
        gsap.to(aura, {
          opacity: 0.35,
          scale: 1.3,
          duration: 0.3,
        });
      };

      const handleLeave = () => {
        gsap.to(cursor, {
          scale: 1,
          background: "radial-gradient(circle, #00a86b 0%, #004d2b 80%)",
          boxShadow: "0 0 20px #00ff9d, 0 0 35px rgba(0,122,70,0.6)",
          duration: 0.35,
          ease: "back.out(1.5)",
        });
        gsap.to(aura, {
          opacity: 0.7,
          scale: 1,
          duration: 0.3,
        });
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

  // Animate sparkles
  useEffect(() => {
    sparkles.forEach((sparkle, index) => {
      const el = sparklesRef.current[sparkle.id];
      if (el) {
        gsap.fromTo(
          el,
          {
            opacity: 0.8,
            scale: 0,
            x: sparkle.x,
            y: sparkle.y,
          },
          {
            opacity: 0,
            scale: 1.5,
            y: sparkle.y - 30,
            duration: 0.8,
            ease: "power2.out",
          }
        );
      }
    });
  }, [sparkles]);

  return (
    <>
      {/* Main cursor */}
<div
  ref={cursorRef}
  className="fixed top-0 left-0 w-7 h-7 rounded-full 
             pointer-events-none z-[9999]
             translate-x-[-50%] translate-y-[-50%] 
             mix-blend-darken shadow-[0_0_12px_rgba(0,130,80,0.35)]"
  style={{
    background: "radial-gradient(circle, #2DAA74 0%, #116C45 80%)",
    border: "1px solid rgba(20,120,80,0.35)",
    willChange: "transform, opacity",
  }}
>
  <div className="absolute inset-0 m-auto w-2 h-2 rounded-full bg-green-900/70 blur-[1px]"></div>
</div>

{/* Aura */}
<div
  ref={auraRef}
  className="fixed top-0 left-0 w-[130px] h-[130px] rounded-full 
             pointer-events-none z-[9998] opacity-60
             translate-x-[-50%] translate-y-[-50%] blur-3xl"
  style={{
    background: `
      radial-gradient(circle, 
        rgba(45,170,116,0.22) 0%, 
        rgba(17,108,69,0.18) 45%, 
        transparent 80%
      )
    `,
    willChange: "transform, opacity",
  }}
></div>

      {/* Aura with texture and animation */}
      <div
        ref={auraRef}
        className="fixed top-0 left-0 w-[140px] h-[140px] rounded-full 
                   opacity-70 pointer-events-none z-[9998]
                   translate-x-[-50%] translate-y-[-50%]"
        style={{
          background: `
            radial-gradient(circle at center, 
              rgba(0, 255, 157, 0.25) 0%, 
              rgba(0, 168, 107, 0.5) 40%, 
              transparent 70%
            )
          `,
          filter: "blur(35px)",
          backgroundImage: `
            repeating-conic-gradient(from 0deg at 50% 50%, 
              rgba(0, 255, 157, 0.99) 0deg, 
              transparent 15deg, 
              rgba(0, 168, 107, 0.8) 30deg, 
              transparent 45deg
            )
          `,
        }}
      ></div>

      {/* Sparkle trail particles */}
      {sparkles.map((sparkle) => (
        <div
          key={sparkle.id}
          ref={(el) => (sparklesRef.current[sparkle.id] = el)}
          className="fixed w-2 h-2 rounded-full bg-green-600 pointer-events-none z-[9997]
                     translate-x-[-50%] translate-y-[-50%] shadow-[0_0_8px_#00ff9d]"
        ></div>
      ))}

    </>
  );
};

export default CursorGlow;

import React, { useEffect, useRef, useState } from "react";

import gsap from "gsap";
import { ScrollToPlugin, ScrollTrigger } from "gsap/all";
import { Coffee } from "lucide-react";



gsap.registerPlugin(ScrollToPlugin, ScrollTrigger);

const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);
  const btnRef = useRef(null);

  useEffect(() => {
    // 🎯 ScrollTrigger to toggle button visibility
    ScrollTrigger.create({
      start: "top+=400 top",
      onEnter: () => {
        setVisible(true);
        gsap.to(btnRef.current, {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.6,
          ease: "power3.out",
        });
      },
      onLeaveBack: () => {
        gsap.to(btnRef.current, {
          y: 100,
          opacity: 0,
          scale: 0.8,
          duration: 0.5,
          ease: "power3.in",
          onComplete: () => setVisible(false),
        });
      },
    });
  }, []);

  // 🔼 Scroll to top when clicked
  const handleScrollTop = () => {
    gsap.to(window, {
      duration: 1.5,
      scrollTo: 0,
      ease: "power4.inOut",
    });

    // Add a small button “bounce” effect for feedback
    gsap.fromTo(
      btnRef.current,
      { scale: 1 },
      { scale: 0.9, yoyo: true, repeat: 1, duration: 0.2, ease: "power2.out" }
    );
  };

  return (
    <button
      ref={btnRef}
      onClick={handleScrollTop}
      className={`fixed bottom-6 right-6 md:bottom-10 md:right-10 z-[9999]
                  bg-green-700 text-white rounded-full shadow-lg 
                  hover:bg-green-800 hover:shadow-[0_0_15px_#00b36b] transition-all
                  p-3 md:p-4 cursor-pointer ${
                    visible ? "flex" : "hidden"
                  } justify-center items-center`}
      style={{
        transform: "translateY(100px)",
        opacity: 0,
        scale: 0.8,
      }}
    >
    
      <Coffee size={28} />
    </button>
  );
};

export default ScrollToTop;

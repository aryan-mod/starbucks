import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ScrollProgress = () => {
  const progressRef = useRef(null);

  useEffect(() => {
    // Create GSAP ScrollTrigger for progress bar
    gsap.to(progressRef.current, {
      scaleX: 1, // fills horizontally
      ease: "none",
      scrollTrigger: {
        scrub: 0.3, // smoothness
      },
    });
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-[4px] bg-transparent z-[9999]">
      <div
        ref={progressRef}
        className="origin-left scale-x-0 h-full bg-green-700 rounded-full progress-appear"
      ></div>
    </div>
  );
};

export default ScrollProgress;

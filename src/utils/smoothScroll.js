import Lenis from "@studio-freight/lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const initSmoothScroll = () => {
  const lenis = new Lenis({
    duration: 0.8, // scroll speed
    easing: (t) => 1 - Math.pow(1 - t, 3), // cubic ease-out
    smooth: true,
    direction: "vertical",
    gestureDirection: "vertical",
    smoothTouch: false, // optional for mobile
  });

  // GSAP sync
  lenis.on("scroll", ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });

  gsap.ticker.lagSmoothing(0);

  console.log("✅ Lenis Smooth Scroll Initialized");
};

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import coffeeCup from "../assets/coffee-cup.png";
import bean1 from "../assets/bean1.png";
import bean2 from "../assets/bean2.png";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const cupRef = useRef(null);
  const beanRefs = useRef([]);

  // 🌀 GSAP animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // ✨ text reveal
      gsap.from(titleRef.current, {
        yPercent: 100,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out",
        delay: 0.3,
      });

      // ☕ coffee cup parallax float
      gsap.fromTo(
        cupRef.current,
        { y: 20 },
        {
          y: -20,
          repeat: -1,
          yoyo: true,
          duration: 3,
          ease: "sine.inOut",
        }
      );
      gsap.to(".parallax-bg", {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
          scrub: true,
        },
      });


      // 🌰 floating beans
      gsap.to(beanRefs.current, {
        y: -30,
        rotation: 30,
        repeat: -1,
        yoyo: true,
        stagger: 0.3,
        duration: 4,
        ease: "sine.inOut",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // 🎯 mouse parallax
  const handleMouseMove = (e) => {
    const { innerWidth, innerHeight } = window;
    const x = (e.clientX / innerWidth - 0.5) * 20;
    const y = (e.clientY / innerHeight - 0.5) * 20;
    gsap.to(cupRef.current, {
      x,
      y,
      duration: 0.6,
      ease: "power2.out",
    });
  };

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      id="home"
      className="relative overflow-hidden min-h-[100vh] flex flex-col-reverse md:flex-row items-center justify-between px-8 md:px-20 py-10 
                 bg-gradient-to-br from-[#f0fff4] via-[#eafaf1] to-[#d9f2e3]
                 animate-[gradientShift_8s_ease_infinite_alternate]"
    >
      {/* 🌿 Floating Parallax Glow (Add This) */}
      <div className="absolute parallax-bg top-10 right-10 w-[300px] h-[300px] bg-green-200 rounded-full blur-3xl opacity-40"></div>
      {/* 📝 Left Content */}
      <div className="space-y-6 max-w-xl z-10">
        <h1
          ref={titleRef}
          className="text-5xl md:text-7xl font-extrabold text-green-900 leading-tight overflow-hidden"
        >
          Start your day with <br />
          <span className="text-green-700">fresh coffee</span>
        </h1>
        <p className="text-gray-700 text-lg">
          Crafted with love & perfection — enjoy Starbucks coffee that awakens
          your senses every morning.
        </p>
        <div className="flex space-x-4">
          <button className="bg-green-700 text-white px-6 py-3 rounded-full text-lg hover:bg-green-800 hover:scale-105 hover:shadow-[0_0_10px_#00834e] transition-transform duration-300">
            Order Now
          </button>
          <button className="border border-green-700 text-green-700 px-6 py-3 rounded-full text-lg hover:bg-green-700 hover:text-white transition hover:scale-105 hover:shadow-[0_0_10px_#00834e] duration-300">
            Explore Menu
          </button>
        </div>
      </div>

      {/* ☕ Right Image */}
      <div className="relative w-full md:w-1/2 flex justify-center items-center">
        <img
          ref={cupRef}
          src={coffeeCup}
          alt="Coffee Cup"
          className="w-[300px] md:w-[420px] drop-shadow-2xl"
        />
        {/* floating coffee beans */}
        <img
          ref={(el) => (beanRefs.current[0] = el)}
          src={bean1}
          alt="bean"
          className="absolute top-20 left-16 w-20 opacity-80"
        />
        <img
          ref={(el) => (beanRefs.current[1] = el)}
          src={bean2}
          alt="bean"
          className="absolute bottom-20 right-24 w-20 opacity-70"
        />
      </div>

      {/* ☁️ Soft light overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/40 pointer-events-none"></div>
    </section>
  );
};

export default Hero;

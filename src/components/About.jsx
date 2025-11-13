import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lottie from "lottie-react";
import steamAnimation from "../assets/steam.json";
import aboutCoffee from "../assets/about-coffee.png";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const aboutRef = useRef(null);
  const imageRef = useRef(null);
  const textRef = useRef(null);
  const steamRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ☕ Animate image from left
      gsap.from(imageRef.current, {
        scrollTrigger: {
          trigger: aboutRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
        x: -120,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
      });

      // 🌿 Animate text from right
      gsap.from(textRef.current, {
        scrollTrigger: {
          trigger: aboutRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
        x: 120,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        delay: 0.2,
      });

      // 💨 Steam gentle floating effect
      gsap.to(steamRef.current, {
        y: -20,
        opacity: 0.9,
        repeat: -1,
        yoyo: true,
        duration: 3,
        ease: "sine.inOut",
      });
    }, aboutRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={aboutRef}
      id="about"
      className="relative flex flex-col md:flex-row items-center justify-between 
                 py-24 px-6 md:px-20 bg-gradient-to-br from-[#ffffff] to-[#f2fbf7]
                 overflow-hidden"
    >
      {/* ☕ Left Side — Image + Steam */}
      <div
        ref={imageRef}
        className="relative md:w-[48%] w-full flex justify-center md:justify-start items-center"
      >
        <div className="relative">
          {/* Steam animation BEHIND the coffee */}
          <div
            ref={steamRef}
            className="absolute -top-24 left-1/2 -translate-x-1/2 z-0 opacity-70"
          >
            <Lottie
              animationData={steamAnimation}
              loop
              autoplay
              className="w-[200px] md:w-[240px] pointer-events-none"
            />
          </div>

          {/* Coffee Image ABOVE steam */}
          <img
            src={aboutCoffee}
            alt="About Coffee"
            className="relative z-10 w-[300px] md:w-[400px] lg:w-[460px] rounded-3xl shadow-2xl"
          />

          {/* Background Glow */}
          <div className="absolute -z-10 top-20 -left-10 w-[260px] h-[260px] rounded-full bg-green-100 blur-3xl opacity-60"></div>
        </div>
      </div>

      {/* 🌿 Right Side — Text */}
      <div
        ref={textRef}
        className="md:w-[48%] w-full space-y-6 mt-12 md:mt-0 text-center md:text-left"
      >
        <h2 className="text-4xl md:text-5xl font-extrabold text-green-900 leading-tight">
          Crafted with Passion <br className="hidden md:block" /> Since 1971
        </h2>

        <p className="text-gray-700 text-lg leading-relaxed">
          Every cup of Starbucks coffee tells a story — brewed with passion,
          care, and a commitment to sustainability. Our beans are handpicked
          from the best farms and roasted to perfection for that signature
          aroma.
        </p>

        <p className="text-gray-600">
          Whether you’re starting your morning or catching up with friends, a
          sip of Starbucks is always a moment of comfort, connection, and joy.
        </p>

        <button
          className="bg-green-700 text-white px-8 py-3 rounded-full text-lg 
                           hover:bg-green-800 hover:scale-105 hover:shadow-[0_0_10px_#00834e]
                           transition-transform duration-300"
        >
          Learn More
        </button>
      </div>

      {/* ☁️ Soft Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent pointer-events-none"></div>
    </section>
  );
};

export default About;

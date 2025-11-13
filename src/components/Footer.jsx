import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Instagram, Twitter, Facebook } from "lucide-react";
import logo from "../assets/starbucks-logo.png";

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef(null);

  useEffect(() => {
    // 🌊 Fade-in reveal when footer scrolls into view
    gsap.fromTo(
      footerRef.current,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 90%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);

  return (
    <footer
      ref={footerRef}
      id="contact"
      className="relative bg-green-800 text-white pt-24 pb-10 overflow-hidden"
    >
      {/* 🌊 Wave Divider */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none rotate-180">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="relative block w-full h-[100px]"
        >
          <path
            d="M321.39 56.44C172.75 68.63 72.57 52.16 0 36.22v83.78h1200V0c-43.15 23.59-132.55 63.05-265.89 73.56-208.74 16.61-372.72-33.31-612.72-17.12z"
            fill="#f2fbf7"
          ></path>
        </svg>
      </div>

      {/* 🌿 Footer Content */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start px-6 md:px-20 z-10 relative">
        {/* ☕ Brand */}
        <div className="mb-10 md:mb-0 w-full md:w-1/3 flex flex-col items-start space-y-4">
          <div className="flex items-center space-x-2">
            <img src={logo} alt="Starbucks Logo" className="w-10 h-10" />
            <h3 className="text-xl font-semibold">Starbucks</h3>
          </div>
          <p className="text-gray-200 leading-relaxed">
            Crafted with care, one cup at a time. Experience the best coffee
            moments with us.
          </p>
        </div>

        {/* 🔗 Quick Links */}
        <div className="w-full md:w-1/3 flex flex-col space-y-2 mb-10 md:mb-0">
          <h4 className="text-lg font-semibold mb-2">Quick Links</h4>
          <a href="#products" className="hover:text-green-300 transition">
            Menu
          </a>
          <a href="#about" className="hover:text-green-300 transition">
            About
          </a>
          <a href="#" className="hover:text-green-300 transition">
            Rewards
          </a>
          <a href="#" className="hover:text-green-300 transition">
            Gift Cards
          </a>
        </div>

        {/* 🌍 Social Media */}
        <div className="w-full md:w-1/3 flex flex-col space-y-3">
          <h4 className="text-lg font-semibold mb-2">Follow Us</h4>
          <div className="flex space-x-5">
            <a
              href="#"
              className="hover:scale-110 transition-transform duration-300"
            >
              <Instagram size={24} />
            </a>
            <a
              href="#"
              className="hover:scale-110 transition-transform duration-300"
            >
              <Twitter size={24} />
            </a>
            <a
              href="#"
              className="hover:scale-110 transition-transform duration-300"
            >
              <Facebook size={24} />
            </a>
          </div>
        </div>
      </div>

      {/* 🪶 Bottom Text */}
      <div className="text-center text-sm text-gray-300 mt-10 border-t border-green-700 pt-6">
        © 2025 Starbucks Coffee Company. All rights reserved.
      </div>

      {/* ☁️ Ambient glow */}
      <div className="absolute -bottom-10 right-10 w-[250px] h-[250px] rounded-full bg-green-600 blur-3xl opacity-30"></div>
      <div className="absolute top-10 left-10 w-[200px] h-[200px] rounded-full bg-green-500 blur-2xl opacity-20"></div>
    </footer>
  );
};

export default Footer;

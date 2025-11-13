import React, { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import gsap from "gsap";
import { ScrollToPlugin, ScrollTrigger } from "gsap/all";
import logo from "../assets/starbucks-logo.png";

gsap.registerPlugin(ScrollToPlugin, ScrollTrigger);

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const navRef = useRef(null);

  // ✅ Smooth scroll handler
  const handleScroll = (target) => {
    setMenuOpen(false);
    gsap.to(window, {
      duration: 1.2,
      scrollTo: { y: `#${target}`, offsetY: 80 },
      ease: "power3.inOut",
    });
  };

  // 🧭 Detect active section
  useEffect(() => {
    const sections = document.querySelectorAll("section, footer");
    const handleActive = () => {
      sections.forEach((sec) => {
        const top = sec.offsetTop - 120;
        const height = sec.offsetHeight;
        const scroll = window.scrollY;
        if (scroll >= top && scroll < top + height) {
          setActiveSection(sec.id);
        }
      });
    };
    window.addEventListener("scroll", handleActive);
    return () => window.removeEventListener("scroll", handleActive);
  }, []);

  // 🌈 GSAP Navbar Scroll Animation
  useEffect(() => {
    const nav = navRef.current;


    // Default: transparent background
    gsap.set(nav, {
      backgroundColor: "rgba(255, 255, 255, 0)",
      boxShadow: "none",
      backdropFilter: "blur(0px)",
      height: "5rem",
    });

    // Animation on scroll
    ScrollTrigger.create({
      start: "top top+=30",
      end: 99999, // continuous trigger
      onUpdate: (self) => {
        const progress = self.progress;
        gsap.to(nav, {
          backgroundColor:
            progress > 0 ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0)",
          boxShadow: progress > 0 ? "0 4px 20px rgba(0,0,0,0.1)" : "none",
          backdropFilter: progress > 0 ? "blur(10px)" : "blur(0px)",
          height: progress > 0 ? "4.5rem" : "5rem",
          duration: 0.5,
          ease: "power3.out",
        });
      },
    });
  }, []);

  // 📱 Animate mobile menu open
  useEffect(() => {
    if (menuOpen) {
      gsap.fromTo(
        ".mobile-menu",
        { y: -40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" }
      );
    }
  }, [menuOpen]);

  return (
    <nav
      ref={navRef}
      className="navbar w-full fixed top-0 left-0 z-50 transition-all duration-500"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-3">
        {/* ☕ Logo */}
        <div
          onClick={() => handleScroll("home")}
          className="flex items-center space-x-2 cursor-pointer"
        >
          <img src={logo} alt="Starbucks Logo" className="w-10 h-10" />
          <h1 className="text-xl font-bold text-green-800">Starbucks</h1>
        </div>

        {/* 🧭 Desktop Menu */}
        <div className="hidden md:block relative">
          <ul className="flex space-x-8 text-green-900 font-medium">
            {["home", "about", "products", "contact"].map((item) => (
              <li
                key={item}
                onClick={() => handleScroll(item)}
                className={`cursor-pointer transition-all duration-300 ${
                  activeSection === item
                    ? "text-green-700 font-semibold border-b-2 border-green-700 pb-1"
                    : "hover:text-green-700"
                }`}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </li>
            ))}
          </ul>
        </div>
        

        {/* 🔘 Sign In */}
        <button className="hidden md:block bg-green-700 text-white px-4 py-2 rounded-full hover:bg-green-800 transition">
          Sign In
        </button>

        {/* 📱 Mobile Menu Button */}
        <div
          className="md:hidden cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </div>
      </div>

      {/* 📱 Mobile Menu */}
      {menuOpen && (
        <div className="mobile-menu md:hidden bg-white shadow-inner border-t border-green-100">
          <ul className="flex flex-col items-center space-y-4 py-4 text-green-900 font-medium">
            {["home", "about", "products", "contact"].map((item) => (
              <li
                key={item}
                onClick={() => handleScroll(item)}
                className={`cursor-pointer ${
                  activeSection === item ? "text-green-700 font-semibold" : ""
                }`}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </li>
            ))}
            <button className="bg-green-700 text-white px-5 py-2 rounded-full hover:bg-green-800 transition">
              Sign In
            </button>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
 
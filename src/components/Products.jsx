import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import VanillaTilt from "vanilla-tilt";

import latte from "../assets/latte.png";
import mocha from "../assets/mocha.png";
import frappuccino from "../assets/frappuccino.png";

gsap.registerPlugin(ScrollTrigger);

const Products = () => {
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 🌿 Reveal animation for product cards
      gsap.fromTo(
        cardsRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          stagger: 0.25,
          scrollTrigger: {
            trigger: ".product-grid",
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
      gsap.to(".product-grid img", {
        y: -10,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.3,
      });
gsap.to("#products", {
  backgroundPosition: "0% 100%",
  ease: "none",
  duration: 10,
  repeat: -1,
  yoyo: true,
});

    });

    // 🌀 Initialize VanillaTilt for 3D hover
    cardsRef.current.forEach((card) => {
      if (card) {
        VanillaTilt.init(card, {
          max: 15,
          speed: 400,
          glare: true,
          "max-glare": 0.2,
          scale: 1.03,
        });
      }
    });

    return () => ctx.revert();
  }, []);

  const products = [
    {
      id: 1,
      name: "Caffè Latte",
      desc: "Rich espresso with steamed milk and a light layer of foam.",
      price: "$4.50",
      img: latte,
    },
    {
      id: 2,
      name: "Caramel Mocha",
      desc: "Freshly steamed milk with mocha sauce and caramel drizzle.",
      price: "$5.25",
      img: mocha,
    },
    {
      id: 3,
      name: "Java Chip Frappuccino",
      desc: "Blended coffee, milk, and ice topped with whipped cream.",
      price: "$5.75",
      img: frappuccino,
    },
  ];

  return (
    <section
      id="products"
      className="relative py-24 px-6 md:px-20 
                 bg-gradient-to-b from-[#f3faf6] via-[#e8f5ec] to-[#dff0e6]
                 overflow-hidden"
    >
      {/* 🌿 Section Heading */}
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-extrabold text-green-900">
          Our Popular Coffees
        </h2>
        <p className="text-gray-700 mt-4 text-lg">
          Handcrafted with love, roasted to perfection.
        </p>
      </div>

      {/* ☕ Product Grid */}
      <div className="product-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 place-items-center">
        {products.map((product, index) => (
          <div
            key={product.id}
            ref={(el) => (cardsRef.current[index] = el)}
            className="bg-white rounded-3xl shadow-lg hover:shadow-2xl 
                       transition-all duration-300 p-6 md:p-8 w-[90%] md:w-[320px]
                       flex flex-col items-center justify-center opacity-100 visible"
          >
            <img
              src={product.img}
              alt={product.name}
              className="w-[150px] md:w-[180px] mb-6 drop-shadow-2xl transition-transform duration-300 hover:scale-105"
            />
            <h3 className="text-2xl font-semibold text-green-800 mb-3">
              {product.name}
            </h3>
            <p className="text-gray-600 text-sm mb-4 text-center leading-relaxed">
              {product.desc}
            </p>
            <p className="text-green-700 font-semibold text-lg mb-4">
              {product.price}
            </p>
            <button
              className="bg-green-700 text-white px-5 py-2 rounded-full 
                               hover:bg-green-800 hover:scale-105 hover:shadow-[0_0_10px_#00834e] 
                               transition-all duration-300"
            >
              Order Now
            </button>
          </div>
        ))}
      </div>

      {/* ☕ Decorative Background Circle */}
      <div className="absolute -bottom-10 -right-10 w-[200px] h-[200px] rounded-full bg-green-100 blur-3xl opacity-50"></div>
      <div className="absolute top-0 left-0 w-[150px] h-[150px] rounded-full bg-green-50 blur-2xl opacity-60"></div>
    </section>
  );
};

export default Products;

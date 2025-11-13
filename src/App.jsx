import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Products from "./components/Products";
import Footer from "./components/Footer";
import ScrollProgress from "./components/ScrollProgress";
import IntroScreen from "./components/IntroScreen";
import ScrollToTop from "./components/ScrollToTop";
import FloatingBeans from "./components/FloatingBeans";
import CursorGlow from "./components/CursorGlow";

function App() {
  const [showIntro, setShowIntro] = useState(true);

  if (showIntro) {
    return <IntroScreen onFinish={() => setShowIntro(false)} />;
  }

  return (
    <>
      <CursorGlow /> {/* ✨ Added here */}
      <ScrollProgress />
      <Navbar />
      <FloatingBeans /> {/* 💨 Added here */}
      <Hero />
      <About />
      <Products />
      <Footer />
      <ScrollToTop />
    </>
  );
}

export default App;

import React, { useEffect, useState, useMemo } from "react";
import "./styles/App.css";

import Header from "./components/Header";
import Hero from "./components/Hero";
import Portfolio from "./components/Portfolio";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import { FiLoader } from "react-icons/fi";

function App() {
  const [loading, setLoading] = useState(true);
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });

  // Generate particles once
  const particles = useMemo(
    () =>
      Array.from({ length: 30 }, (_, i) => ({
        id: i,
        size: Math.random() * 3 + 1,
        x: Math.random() * 100,
        y: Math.random() * 100,
        duration: Math.random() * 10 + 10,
        delay: Math.random() * 5,
      })),
    []
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    const handleMouseMove = (e) => {
      setCursorPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className="app">
      {/* Background layers */}
      <div className="cinematic-bg" />
      <div className="noise-overlay" />
      <div className="vignette-overlay" />
      <div className="grid-pattern" />

      {/* Gold dust particles */}
      <div className="particles-container">
        {particles.map((p) => (
          <div
            key={p.id}
            className="particle"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Custom cursor */}
      <div
        className="custom-cursor"
        style={{
          transform: `translate(${cursorPosition.x - 15}px, ${
            cursorPosition.y - 15
          }px)`,
        }}
      />

      {/* Loader */}
      {loading && (
        <div className="cine-loader">
          <div className="loader-content">
            <div className="loader-icon">
              <FiLoader className="spin" />
            </div>
            <h1 className="loader-title">CINEMORPH STUDIO</h1>
            <p className="loader-subtext">ROLLING • • •</p>
            <div className="loader-bar">
              <div className="loader-bar-fill" />
            </div>
          </div>
        </div>
      )}

      {/* Main content */}
      {!loading && (
        <div className="main-content fade-in">
          <Header />
          <Hero />
          <Portfolio />
          <Services />
          <Contact />
          <Footer />

          <button
            className="scroll-top"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <i className="fas fa-chevron-up" />
          </button>
        </div>
      )}
    </div>
  );
}

export default App;

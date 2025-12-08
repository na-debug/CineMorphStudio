import React, { useState, useEffect } from "react";
import { FaPlay } from "react-icons/fa";
import "../styles/Hero.css";

const Hero = () => {
  const [counters, setCounters] = useState({
    projects: 0,
    clients: 0,
    awards: 0,
    support: 0,
  });

  const stats = [
    { key: "projects", value: 2, label: "PROJECTS" },
    { key: "clients", value: 2, label: "CLIENTS" },
    { key: "awards", value: 1, label: "AWARDS" },
    { key: "support", value: 24, label: "SUPPORT" },
  ];

  useEffect(() => {
    const duration = 2000;
    const interval = 50;
    const steps = duration / interval;

    const timers = stats.map((stat) => {
      let step = 0;
      const increment = stat.value / steps;

      const timer = setInterval(() => {
        step++;
        setCounters((prev) => ({
          ...prev,
          [stat.key]: Math.min(Math.floor(increment * step), stat.value),
        }));

        if (step >= steps) clearInterval(timer);
      }, interval);

      return timer;
    });

    return () => timers.forEach(clearInterval);
  }, []);

  const scrollToPortfolio = () => {
    const el = document.getElementById("portfolio");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-subtitle text-reveal">
            <span className="subtitle-line"></span>
            CINEMATIC EXCELLENCE
            <span className="subtitle-line"></span>
          </div>

          <h1 className="hero-title text-reveal delay-1">
            WE CREATE
            <span className="title-gradient"> VISUAL</span>
            <br />
            <span className="title-stroke">MAGIC</span>
          </h1>

          <p className="hero-description text-reveal delay-2">
            Transforming visions into cinematic reality through innovative
            storytelling and cutting-edge production techniques.
          </p>

          <div className="hero-buttons text-reveal delay-3">
            <button className="btn btn-primary hover-scale">
              <FaPlay />
              WATCH SHOWREEL
            </button>

            <button
              className="btn btn-secondary hover-scale"
              onClick={scrollToPortfolio}
            >
              VIEW PORTFOLIO
            </button>
          </div>

          <div className="hero-stats">
            {stats.map((stat, index) => (
              <div
                key={stat.key}
                className="stat-item fade-in-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="stat-value">{counters[stat.key]}+</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="scroll-indicator bounce" onClick={scrollToPortfolio}>
        <svg width="24" height="24" viewBox="0 0 24 24">
          <path
            d="M12 5v14M5 12l7 7 7-7"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;

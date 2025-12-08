import React, { useState, useEffect } from "react";
import { FaFilm, FaBars, FaTimes } from "react-icons/fa";
import "../styles/Header.css"; // Make sure this path is correct

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = ["home", "portfolio", "services", "contact"];
    let lastScroll = 0;

    const handleScroll = () => {
      const currentScroll = window.scrollY;

      // Background & blur on scroll
      setIsScrolled(currentScroll > 50);

      // Active section logic
      const current = sections.find((section) => {
        const el = document.getElementById(section);
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= 100 && rect.bottom >= 100;
      });
      if (current) setActiveSection(current);

      // Hide header on scroll down, reveal on scroll up
      const headerEl = document.querySelector(".header");
      if (currentScroll > lastScroll && currentScroll > 120) {
        headerEl.classList.add("hide");
      } else {
        headerEl.classList.remove("hide");
      }

      lastScroll = currentScroll;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "home", label: "HOME" },
    { id: "portfolio", label: "PORTFOLIO" },
    { id: "services", label: "SERVICES" },
    { id: "contact", label: "CONTACT" },
  ];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (!element) return;

    const offset = 80;
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    });

    setIsMobileMenuOpen(false);
  };

  return (
    <header className={`header ${isScrolled ? "scrolled" : ""}`}>
      <div className="container header-container">
        {/* Logo */}
        <div className="logo" onClick={() => scrollToSection("home")}>
          <FaFilm className="logo-icon" />
          <div className="logo-text">
            <span className="logo-main">CINEMORPH</span>
            <span className="logo-sub">STUDIO</span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`nav-link ${
                activeSection === item.id ? "active" : ""
              }`}
              onClick={() => scrollToSection(item.id)}
            >
              {item.label}
              {activeSection === item.id && <div className="nav-indicator" />}
            </button>
          ))}
        </nav>

        {/* CTA */}
        <button
          className="btn cta-button"
          onClick={() => scrollToSection("contact")}
        >
          START PROJECT <span className="cta-arrow">→</span>
        </button>

        {/* Mobile Menu Toggle */}
        <button
          className="mobile-menu-btn"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isMobileMenuOpen ? "open" : ""}`}>
        {navItems.map((item) => (
          <button
            key={item.id}
            className="mobile-nav-link"
            onClick={() => scrollToSection(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
    </header>
  );
};

export default Header;

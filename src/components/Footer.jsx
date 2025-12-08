import React from "react";
import { motion } from "framer-motion";
import { FaFilm, FaArrowUp } from "react-icons/fa";
import "../styles/Footer.css";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer">
      <div className="container">
        {/* MAIN FOOTER CONTENT */}
        <div className="footer-main">
          {/* BRAND SECTION */}
          <div className="footer-brand">
            <div className="footer-logo">
              <FaFilm className="logo-icon" />
              <div>
                <h3>CINEMORPH</h3>
                <p>STUDIO</p>
              </div>
            </div>
            <p className="brand-tagline">
              Transforming visions into cinematic reality through innovative
              storytelling and cutting-edge production.
            </p>
          </div>

          {/* LINKS */}
          <div className="footer-links">
            <div className="link-column">
              <h4>QUICK LINKS</h4>
              <ul>
                <li>
                  <a href="#home">Home</a>
                </li>
                <li>
                  <a href="#portfolio">Portfolio</a>
                </li>
                <li>
                  <a href="#services">Services</a>
                </li>
                <li>
                  <a href="#contact">Contact</a>
                </li>
              </ul>
            </div>

            <div className="link-column">
              <h4>SERVICES</h4>
              <ul>
                <li>
                  <a href="#services">Film Production</a>
                </li>
                <li>
                  <a href="#services">Post Production</a>
                </li>
                <li>
                  <a href="#services">Sound Design</a>
                </li>
                <li>
                  <a href="#services">Visual Effects</a>
                </li>
              </ul>
            </div>

            <div className="link-column">
              <h4>LEGAL</h4>
              <ul>
                <li>
                  <a href="#">Privacy Policy</a>
                </li>
                <li>
                  <a href="#">Terms of Service</a>
                </li>
                <li>
                  <a href="#">Cookie Policy</a>
                </li>
                <li>
                  <a href="#">Disclaimer</a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* FOOTER BOTTOM */}
        <div className="footer-bottom">
          <div className="copyright">
            <p>
              &copy; {new Date().getFullYear()} Cinemorph Studio. All rights
              reserved.
            </p>
            <p className="made-with">
              Made with <span className="heart">❤</span> by creative minds
            </p>
          </div>

          <div className="footer-social">
            <a
              href="https://www.instagram.com/nareshnaikbanavathu_/"
              className="social-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-instagram"></i>
            </a>

            <a
              href="https://vimeo.com/cinemorph"
              className="social-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-vimeo"></i>
            </a>

            <a
              href="https://youtube.com/@cinemorphstudio" 
              className="social-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-youtube"></i>
            </a>

            <a
              href="https://www.linkedin.com/in/naresh-naik-banavathu/" 
              className="social-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-linkedin"></i>
            </a>
          </div>

          <motion.button
            className="back-to-top"
            onClick={scrollToTop}
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.9 }}
          >
            <FaArrowUp />
          </motion.button>
        </div>
      </div>

      {/* WAVE DECORATION */}
      <div className="footer-wave">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,
          168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,
          146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
          ></path>
        </svg>
      </div>
    </footer>
  );
};

export default Footer;

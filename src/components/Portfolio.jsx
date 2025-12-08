import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPlay, FaExternalLinkAlt, FaTimes } from "react-icons/fa";
import "../styles/Portfolio.css";

const Portfolio = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: "ECHOES",
      category: "Short Film",
      year: "2024",
      description:
        "A psychological drama exploring memory and identity through surreal cinematography and atmospheric sound design.",
      tags: ["Drama", "Psychological", "Cinematic", "Surreal"],
      image:
        "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&auto=format&fit=crop&q=80",
      videoUrl: "#",
    },
    {
      id: 2,
      title: "NEON DREAMS",
      category: "Music Video",
      year: "2023",
      description:
        "Vibrant cyberpunk aesthetic music video featuring advanced color grading and motion graphics.",
      tags: ["Music", "Cyberpunk", "Color Grading", "VFX"],
      image:
        "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&auto=format&fit=crop&q=80",
      videoUrl: "#",
    },
    {
      id: 3,
      title: "TECHBRAND X",
      category: "Commercial",
      year: "2024",
      description:
        "Futuristic product launch campaign with 3D animations and dynamic camera movements.",
      tags: ["Commercial", "Tech", "3D Animation", "Product"],
      image:
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&auto=format&fit=crop&q=80",
      videoUrl: "#",
    },
    {
      id: 4,
      title: "SILENT WHISPERS",
      category: "Documentary",
      year: "2023",
      description:
        "Exploring underwater ecosystems with breathtaking cinematography and immersive soundscapes.",
      tags: ["Documentary", "Nature", "Cinematography", "Wildlife"],
      image:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
      videoUrl: "#",
    },
    {
      id: 5,
      title: "URBAN FLOW",
      category: "Brand Film",
      year: "2024",
      description:
        "Urban lifestyle brand storytelling with dynamic editing and atmospheric lighting.",
      tags: ["Brand", "Lifestyle", "Motion Graphics", "Urban"],
      image:
        "https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?w=800&auto=format&fit=crop&q=80",
      videoUrl: "#",
    },
    {
      id: 6,
      title: "RETRO FUTURE",
      category: "Experimental",
      year: "2024",
      description:
        "80s synthwave visual experiment with retro-futuristic aesthetics and analog effects.",
      tags: ["Experimental", "Retro", "VFX", "Synthwave"],
      image:
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80",
      videoUrl: "#",
    },
  ];

  const categories = [
    "ALL",
    "FILM",
    "MUSIC",
    "COMMERCIAL",
    "DOCUMENTARY",
    "EXPERIMENTAL",
  ];

  return (
    <section id="portfolio" className="portfolio">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-header"
        >
          <h2 className="section-title">
            FEATURED <span className="highlight">PROJECTS</span>
          </h2>
          <p className="section-subtitle">Each frame tells a story</p>
        </motion.div>

        <div className="category-filter">
          {categories.map((category) => (
            <button key={category} className="category-btn">
              {category}
            </button>
          ))}
        </div>

        <div className="portfolio-grid">
          <AnimatePresence>
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="portfolio-card"
                onClick={() => setSelectedProject(project)}
              >
                <div className="card-image">
                  <img src={project.image} alt={project.title} loading="lazy" />
                  <div className="card-overlay">
                    <div className="overlay-content">
                      <motion.button
                        className="play-btn"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <FaPlay />
                      </motion.button>
                      <button className="view-btn">
                        <FaExternalLinkAlt />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="card-content">
                  <div className="card-header">
                    <h3 className="card-title">{project.title}</h3>
                    <span className="card-year">{project.year}</span>
                  </div>
                  <p className="card-category">{project.category}</p>
                  <div className="card-tags">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="view-more"
        >
          <button className="btn btn-secondary view-more-btn">
            VIEW ALL PROJECTS
            <motion.span
              className="arrow"
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              →
            </motion.span>
          </button>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="project-modal"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
              className="modal-content"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="close-modal"
                onClick={() => setSelectedProject(null)}
              >
                <FaTimes />
              </button>

              <div className="modal-image">
                <img src={selectedProject.image} alt={selectedProject.title} />
              </div>

              <div className="modal-info">
                <h2>{selectedProject.title}</h2>
                <div className="modal-meta">
                  <span className="modal-category">
                    {selectedProject.category}
                  </span>
                  <span className="modal-year">{selectedProject.year}</span>
                </div>
                <p className="modal-description">
                  {selectedProject.description}
                </p>

                <div className="modal-tags">
                  {selectedProject.tags.map((tag) => (
                    <span key={tag} className="modal-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="modal-actions">
                  <button className="btn btn-primary">
                    <FaPlay /> WATCH FILM
                  </button>
                  <button className="btn btn-secondary">
                    <FaExternalLinkAlt /> VIEW CASE STUDY
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Portfolio;

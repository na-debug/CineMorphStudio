import React from "react";
import { motion } from "framer-motion";
import {
  FaVideo,
  FaFilm,
  FaMusic,
  FaMagic,
  FaLightbulb,
  FaRocket,
} from "react-icons/fa";
import "../styles/Services.css";

const Services = () => {
  const services = [
    {
      icon: <FaVideo />,
      title: "Film Production",
      description:
        "From concept development to final delivery, we handle every aspect of film production with cinematic excellence.",
      features: [
        "Pre-production",
        "Cinematography",
        "Directing",
        "Production Management",
      ],
    },
    {
      icon: <FaFilm />,
      title: "Post Production",
      description:
        "Professional editing, color grading, and visual effects to bring your vision to life with precision.",
      features: ["Video Editing", "Color Grading", "VFX", "Motion Graphics"],
    },
    {
      icon: <FaMusic />,
      title: "Sound Design",
      description:
        "Immersive audio experiences with professional sound design and original music composition.",
      features: ["Sound Mixing", "Foley", "Original Score", "Audio Mastering"],
    },
    {
      icon: <FaMagic />,
      title: "Visual Effects",
      description:
        "Cutting-edge VFX and CGI to create stunning visual experiences that captivate audiences.",
      features: ["3D Animation", "Compositing", "CGI", "Special Effects"],
    },
    {
      icon: <FaLightbulb />,
      title: "Creative Strategy",
      description:
        "Strategic storytelling and creative direction for impactful brand narratives and campaigns.",
      features: [
        "Creative Direction",
        "Storyboarding",
        "Brand Strategy",
        "Campaign Planning",
      ],
    },
    {
      icon: <FaRocket />,
      title: "Distribution",
      description:
        "Maximize your reach with our comprehensive distribution and marketing solutions.",
      features: [
        "Film Festivals",
        "Digital Platforms",
        "Theatrical Release",
        "Marketing Campaigns",
      ],
    },
  ];

  const processSteps = [
    { step: "01", title: "Discovery", desc: "Understanding your vision" },
    { step: "02", title: "Strategy", desc: "Planning the approach" },
    { step: "03", title: "Production", desc: "Bringing ideas to life" },
    { step: "04", title: "Post-Production", desc: "Perfecting the details" },
    { step: "05", title: "Delivery", desc: "Sharing with the world" },
  ];

  return (
    <section id="services" className="services">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-header"
        >
          <h2 className="section-title">
            OUR <span className="highlight">SERVICES</span>
          </h2>
          <p className="section-subtitle">End-to-end cinematic solutions</p>
        </motion.div>

        <div className="services-grid">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="service-card"
            >
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>

              <div className="service-features">
                {service.features.map((feature, idx) => (
                  <span key={idx} className="feature-tag">
                    {feature}
                  </span>
                ))}
              </div>

              <button className="btn btn-secondary service-btn">
                LEARN MORE
                <motion.span
                  className="btn-arrow"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
              </button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="process-timeline"
        >
          <h3 className="timeline-title">OUR PROCESS</h3>

          <div className="timeline">
            {processSteps.map((item, index) => (
              <div key={index} className="timeline-item">
                <div className="timeline-step">{item.step}</div>
                <div className="timeline-content">
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;

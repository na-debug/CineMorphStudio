import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaPaperPlane,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaCheck,
} from "react-icons/fa";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    // add/remove filled class for dropdown animation
    if (name === "projectType") {
      if (value !== "") {
        e.target.classList.add("filled");
      } else {
        e.target.classList.remove("filled");
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise((res) => setTimeout(res, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);

    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: "", email: "", projectType: "", message: "" });
    }, 3000);
  };

  const contactInfo = [
    {
      icon: <FaPhone />,
      title: "Phone",
      info: "+91 9876543210",
      action: "tel:+919876543210",
    },
    {
      icon: <FaEnvelope />,
      title: "Email",
      info: "hello@cinemorph.com",
      action: "mailto:hello@cinemorph.com",
    },
    {
      icon: <FaMapMarkerAlt />,
      title: "Studio",
      info: "Kunchanapalli, Vijayawada, India",
      action: "https://maps.google.com",
    },
  ];

  return (
    <section id="contact" className="section contact">
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-header"
        >
          <h2 className="section-title">
            START YOUR <span className="highlight">PROJECT</span>
          </h2>
          <p className="section-subtitle">
            Let's create something amazing together
          </p>
        </motion.div>

        <div className="contact-content">
          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="contact-info"
          >
            <h3 className="info-title">GET IN TOUCH</h3>
            <p className="info-description">
              Have a project in mind? We'd love to hear about it.
            </p>

            <div className="info-cards">
              {contactInfo.map((item, i) => (
                <a
                  key={i}
                  href={item.action}
                  className="info-card"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="info-icon">{item.icon}</div>
                  <div className="info-content">
                    <h4>{item.title}</h4>
                    <p>{item.info}</p>
                  </div>
                </a>
              ))}
            </div>

            <div className="social-links">
              <h4>FOLLOW US</h4>

              <div className="social-icons">
                {["instagram", "youtube", "linkedin", "vimeo"].map(
                  (platform) => (
                    <a
                      key={platform}
                      href={`https://${platform}.com`}
                      className="social-icon"
                      target="_blank"
                    >
                      <i className={`fab fa-${platform}`}></i>
                    </a>
                  )
                )}
              </div>
            </div>
          </motion.div>

          {/* RIGHT SIDE — FORM */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="contact-form-container"
          >
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label>YOUR NAME *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  placeholder="Naresh Naik"
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>EMAIL ADDRESS *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  placeholder="naresh@example.com"
                  onChange={handleChange}
                  required
                />
              </div>

              {/* CUSTOM DROPDOWN */}
              <div className="form-group dropdown-wrapper">
                <label>PROJECT TYPE *</label>

                <div className="dropdown-container">
                  <select
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select project type</option>
                    <option value="film">Short Film</option>
                    <option value="music">Music Video</option>
                    <option value="commercial">Commercial</option>
                    <option value="documentary">Documentary</option>
                    <option value="brand">Brand Film</option>
                    <option value="other">Other</option>
                  </select>

                  <div className="dropdown-arrow">▼</div>
                </div>
              </div>

              <div className="form-group">
                <label>YOUR VISION *</label>
                <textarea
                  name="message"
                  rows="5"
                  placeholder="Tell us about your project..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <motion.button
                type="submit"
                className="btn btn-primary submit-btn"
                disabled={isSubmitting}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {isSubmitting ? (
                  <span className="submitting">
                    <span className="spinner"></span>
                    SENDING...
                  </span>
                ) : isSubmitted ? (
                  <span className="submitted">
                    <FaCheck /> MESSAGE SENT!
                  </span>
                ) : (
                  <span className="submit-text">
                    <FaPaperPlane /> SEND MESSAGE
                  </span>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

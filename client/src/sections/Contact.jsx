import { useState } from "react";
import { motion } from "framer-motion";

import {
  FiMail,
  FiGithub,
  FiLinkedin,
  FiInstagram,
  FiSend,
  FiMapPin,
} from "react-icons/fi";

import "../styles/contact.css";

// =====================================
// BACKEND API URL
// =====================================

const API_URL = import.meta.env.VITE_API_URL;

// =====================================
// CONTACT COMPONENT
// =====================================

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  // =====================================
  // HANDLE INPUT CHANGE
  // =====================================

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (status.message) {
      setStatus({
        type: "",
        message: "",
      });
    }
  };

  // =====================================
  // HANDLE FORM SUBMIT
  // =====================================

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (loading) return;

    setLoading(true);

    setStatus({
      type: "",
      message: "",
    });

    try {
      if (!API_URL) {
        throw new Error(
          "Server configuration is missing. Please try again later."
        );
      }

      const response = await fetch(`${API_URL}/api/contact`, {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(formData),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to send your message."
        );
      }

      setStatus({
        type: "success",
        message: "Your message has been sent successfully!",
      });

      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error.message ||
          "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  // =====================================
  // CONTACT DETAILS
  // =====================================

  const contactDetails = [
    {
      icon: <FiMail />,
      title: "Email",
      value: "shantanujadhav283@gmail.com",
      link: "mailto:shantanujadhav283@gmail.com",
    },
    {
      icon: <FiGithub />,
      title: "GitHub",
      value: "github.com/shantanujadhav6565",
      link: "https://github.com/shantanujadhav6565",
    },
    {
      icon: <FiLinkedin />,
      title: "LinkedIn",
      value: "Connect with me",
      link: "https://www.linkedin.com/in/shantanu-jadhav-137634310/",
    },
    {
      icon: <FiMapPin />,
      title: "Location",
      value: "Pune, Maharashtra, India",
      link: null,
    },
  ];

  // =====================================
  // SOCIAL LINKS
  // =====================================

  const socials = [
    {
      name: "GitHub",
      icon: <FiGithub />,
      link: "https://github.com/shantanujadhav6565",
    },
    {
      name: "LinkedIn",
      icon: <FiLinkedin />,
      link: "https://www.linkedin.com/in/shantanu-jadhav-137634310/",
    },
    {
      name: "Instagram",
      icon: <FiInstagram />,
      link: "https://www.instagram.com/shantanu_jadhav6565/",
    },
    {
      name: "X (Twitter)",
      icon: <span className="x-social-icon">𝕏</span>,
      link: "https://x.com/Shantanu_6565",
    },
  ];

  // =====================================
  // JSX
  // =====================================

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        {/* SECTION HEADING */}

        <motion.div
          className="contact-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.6,
            ease: "easeOut",
          }}
        >
          <span className="contact-subtitle">
            GET IN TOUCH
          </span>

          <h2>
            Contact <span>Me</span>
          </h2>

          <p>
            Have a project idea or an opportunity?
            Feel free to get in touch with me.
          </p>
        </motion.div>

        {/* CONTACT CONTENT */}

        <div className="contact-content">

          {/* LEFT SIDE */}

          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.7,
              ease: "easeOut",
            }}
          >
            <span className="contact-small-title">
              LET'S CONNECT
            </span>

            <h3>
              Let's work <span>together.</span>
            </h3>

            <p className="contact-description">
              I'm always interested in learning new things,
              working on exciting projects and connecting
              with developers. You can reach me through
              the details below.
            </p>

            {/* CONTACT DETAILS */}

            <div className="contact-details">
              {contactDetails.map((item, index) => (
                <a
                  href={item.link || undefined}
                  key={index}
                  className="contact-detail-card"
                  target={
                    item.title === "Email" || !item.link
                      ? undefined
                      : "_blank"
                  }
                  rel="noopener noreferrer"
                  onClick={
                    !item.link
                      ? (event) => event.preventDefault()
                      : undefined
                  }
                >
                  <div className="contact-detail-icon">
                    {item.icon}
                  </div>

                  <div className="contact-detail-text">
                    <h4>{item.title}</h4>
                    <p>{item.value}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* SOCIAL LINKS */}

            <div className="contact-social-area">
              <h4>Follow Me</h4>

              <div className="contact-socials">
                {socials.map((item) => (
                  <a
                    href={item.link}
                    key={item.name}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.name}
                    title={item.name}
                  >
                    {item.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* RIGHT SIDE - CONTACT FORM */}

          <motion.div
            className="contact-form-wrapper"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.7,
              ease: "easeOut",
            }}
          >
            <div className="contact-form-heading">
              <h3>Send Me a Message</h3>
              <p>I'll be happy to hear from you.</p>
            </div>

            <form
              className="contact-form"
              onSubmit={handleSubmit}
            >

              {/* NAME */}

              <div className="contact-input-group">
                <label htmlFor="contact-name">
                  Your Name
                </label>

                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  maxLength={80}
                  required
                />
              </div>

              {/* EMAIL */}

              <div className="contact-input-group">
                <label htmlFor="contact-email">
                  Your Email
                </label>

                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  maxLength={254}
                  required
                />
              </div>

              {/* MESSAGE */}

              <div className="contact-input-group">
                <label htmlFor="contact-message">
                  Your Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Write your message..."
                  value={formData.message}
                  onChange={handleChange}
                  maxLength={3000}
                  required
                />
              </div>

              {/* SUCCESS / ERROR MESSAGE */}

              {status.message && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`contact-status ${status.type}`}
                >
                  {status.message}
                </p>
              )}

              {/* SUBMIT BUTTON */}

              <button
                type="submit"
                className="contact-submit-btn"
                disabled={loading}
              >
                {loading ? "Sending..." : "Send Message"}
                <FiSend />
              </button>

            </form>
          </motion.div>
        </div>

        {/* BOTTOM NOTE */}

        <motion.div
          className="contact-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p>
            Designed & Built with <span>♥</span> by Shantanu Jadhav
          </p>
        </motion.div>

      </div>
    </section>
  );
}

export default Contact;
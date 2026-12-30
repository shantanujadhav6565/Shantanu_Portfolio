import { useState } from "react";
import { motion } from "framer-motion";

import {
  FiMail,
  FiGithub,
  FiLinkedin,
  FiInstagram,
  FiSend,
  FiMapPin,
  FiMessageCircle,
} from "react-icons/fi";

import "../styles/contact.css";

const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");
const WHATSAPP_NUMBER = (import.meta.env.VITE_WHATSAPP_NUMBER || "").replace(/\D/g, "");

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (status.message) {
      setStatus({ type: "", message: "" });
    }
  };

  const whatsappMessage = [
    "Hello Shantanu, I contacted you through your portfolio.",
    "",
    `Name: ${formData.name.trim()}`,
    `Email: ${formData.email.trim()}`,
    "",
    "Message:",
    formData.message.trim(),
  ].join("\n");

  const whatsappLink = WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`
    : "";

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (loading) return;

    if (!API_URL) {
      setStatus({
        type: "error",
        message: "Contact service is not configured. Please try again later.",
      });
      return;
    }

    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to send your message.");
      }

      setStatus({
        type: "success",
        message: "Email sent successfully! You can also send the same message on WhatsApp.",
      });

      // Keep the entered details so the visitor can also open WhatsApp
      // with the same pre-filled message after sending the email.
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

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
  ];

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <motion.div
          className="contact-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <span className="contact-subtitle">GET IN TOUCH</span>
          <h2>
            Contact <span>Me</span>
          </h2>
          <p>
            Have a project idea or an opportunity? Feel free to get in touch.
          </p>
        </motion.div>

        <div className="contact-content">
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
          >
            <span className="contact-small-title">LET'S CONNECT</span>
            <h3>
              Let's work <span>together.</span>
            </h3>
            <p className="contact-description">
              I'm interested in exciting projects, new opportunities and
              connecting with developers. Reach me through the details below.
            </p>

            <div className="contact-details">
              {contactDetails.map((item) => (
                <a
                  href={item.link || undefined}
                  key={item.title}
                  className="contact-detail-card"
                  target={item.title === "Email" || !item.link ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  onClick={!item.link ? (event) => event.preventDefault() : undefined}
                >
                  <div className="contact-detail-icon">{item.icon}</div>
                  <div className="contact-detail-text">
                    <h4>{item.title}</h4>
                    <p>{item.value}</p>
                  </div>
                </a>
              ))}
            </div>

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

          <motion.div
            className="contact-form-wrapper"
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
          >
            <div className="contact-form-heading">
              <h3>Send Me a Message</h3>
              <p>Your message will be delivered to my email.</p>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-input-group">
                <label htmlFor="contact-name">Your Name</label>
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

              <div className="contact-input-group">
                <label htmlFor="contact-email">Your Email</label>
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

              <div className="contact-input-group">
                <label htmlFor="contact-message">Your Message</label>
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

              {status.message && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`contact-status ${status.type}`}
                  style={{
                    color: status.type === "success" ? "#64d8c2" : "#ff7777",
                    fontSize: "13px",
                    lineHeight: 1.6,
                  }}
                >
                  {status.message}
                </p>
              )}

              <button
                type="submit"
                className="contact-submit-btn"
                disabled={loading}
              >
                {loading ? "Sending Email..." : "Send Email"}
                <FiSend />
              </button>

              {whatsappLink ? (
                <a
                  href={whatsappLink}
                  className="contact-submit-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: "none", marginTop: "10px" }}
                >
                  Continue on WhatsApp
                  <FiMessageCircle />
                </a>
              ) : (
                <p style={{ color: "#aab1c1", fontSize: "12px" }}>
                  WhatsApp contact is not configured yet.
                </p>
              )}

              <p style={{ color: "#8993a8", fontSize: "11px", lineHeight: 1.6 }}>
                WhatsApp opens a pre-filled message. The visitor must press
                Send in WhatsApp to deliver it.
              </p>
            </form>
          </motion.div>
        </div>

        <motion.div
          className="contact-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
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


import { motion } from "framer-motion";

import {
  FiMail,
  FiMessageCircle,
  FiArrowUpRight,
  FiMapPin,
  FiCode,
  FiSmartphone,
  FiGlobe,
} from "react-icons/fi";

import "../styles/contact.css";

// CONTACT DETAILS
const EMAIL = "shantanujadhav283@gmail.com";
const WHATSAPP_NUMBER = "917887496565";

// EMAIL SUBJECT AND MESSAGE
const SUBJECT = encodeURIComponent("Portfolio Contact");

const EMAIL_MESSAGE = encodeURIComponent(
  "Hello Shantanu,\n\nI visited your portfolio and would like to connect with you."
);

// MOBILE DEFAULT EMAIL APP
const EMAIL_APP_LINK =
  `mailto:${EMAIL}?subject=${SUBJECT}&body=${EMAIL_MESSAGE}`;

// GMAIL BROWSER
const GMAIL_BROWSER_LINK =
  `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${SUBJECT}&body=${EMAIL_MESSAGE}`;

// WHATSAPP
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hello Shantanu, I visited your portfolio and would like to connect with you."
);

const WHATSAPP_LINK =
  `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        {/* HEADING */}
        <motion.div
          className="contact-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <span className="contact-eyebrow">
            <span className="contact-eyebrow-line" />
            GET IN TOUCH
            <span className="contact-eyebrow-line" />
          </span>

          <h2>
            Let's Start a <span>Conversation.</span>
          </h2>

          <p>
            Have an opportunity, project idea, or just want to connect?
            I'd be happy to hear from you.
          </p>
        </motion.div>

        {/* MAIN CONTACT CARD */}
        <motion.div
          className="contact-main-card"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
        >
          <div className="contact-card-glow" />

          {/* LEFT CONTENT */}
          <div className="contact-left">

            <span className="contact-available">
              <span className="contact-status-dot" />
              OPEN TO OPPORTUNITIES
            </span>

            <h3>
              Let's build
              <br />
              something <span>great.</span>
            </h3>

            <p>
              I'm always interested in connecting with developers,
              recruiters, and people working on exciting ideas.
              Choose your preferred way to reach me.
            </p>

            <div className="contact-location">
              <FiMapPin />
              <span>Pune, Maharashtra, India</span>
            </div>

          </div>

          {/* RIGHT CONTENT */}
          <div className="contact-right">

            {/* MOBILE EMAIL APP */}
            <a
              href={EMAIL_APP_LINK}
              className="contact-option email-option"
              aria-label="Open default email app"
            >
              <div className="contact-option-icon">
                <FiSmartphone />
              </div>

              <div className="contact-option-content">
                <span className="contact-option-label">
                  MOBILE EMAIL
                </span>

                <h4>Open Email App</h4>

                <p>Send email from your mobile</p>
              </div>

              <span className="contact-option-arrow">
                <FiArrowUpRight />
              </span>
            </a>

            {/* GMAIL BROWSER */}
            <a
              href={GMAIL_BROWSER_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-option email-option"
              aria-label="Open Gmail in browser"
            >
              <div className="contact-option-icon">
                <FiGlobe />
              </div>

              <div className="contact-option-content">
                <span className="contact-option-label">
                  WEB EMAIL
                </span>

                <h4>Gmail Browser</h4>

                <p>{EMAIL}</p>
              </div>

              <span className="contact-option-arrow">
                <FiArrowUpRight />
              </span>
            </a>

            {/* WHATSAPP */}
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-option whatsapp-option"
              aria-label="Open WhatsApp chat"
            >
              <div className="contact-option-icon">
                <FiMessageCircle />
              </div>

              <div className="contact-option-content">
                <span className="contact-option-label">
                  QUICK MESSAGE
                </span>

                <h4>WhatsApp Me</h4>

                <p>Chat with me directly</p>
              </div>

              <span className="contact-option-arrow">
                <FiArrowUpRight />
              </span>
            </a>

            {/* NOTE */}
            <div className="contact-note">
              <span className="contact-note-dot" />

              Usually happy to connect and discuss new opportunities.
            </div>

          </div>
        </motion.div>

        {/* BOTTOM SECTION */}
        <motion.div
          className="contact-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="contact-bottom-line" />

          <p>
            <FiCode />
            Designed & Built by <span>Shantanu Jadhav</span>
          </p>

          <span className="contact-copyright">
            © {new Date().getFullYear()} All Rights Reserved.
          </span>

          <div className="contact-bottom-line" />

        </motion.div>

      </div>
    </section>
  );
}

export default Contact;
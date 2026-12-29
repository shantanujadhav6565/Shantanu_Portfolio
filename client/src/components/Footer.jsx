
import {
  FiGithub,
  FiLinkedin,
  FiInstagram,
  FiArrowUp,
  FiArrowUpRight,
  FiDownload,
} from "react-icons/fi";

import "../styles/footer.css";

function Footer() {
  const quickLinks = [
    { name: "Home", link: "#home" },
    { name: "Skills", link: "#skills" },
    { name: "Projects", link: "#projects" },
    { name: "About", link: "#about" },
    { name: "Contact", link: "#contact" },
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
    {
      name: "X",
      icon: <span className="footer-x-icon">𝕏</span>,
      link: "https://x.com/Shantanu_6565",
    },
  ];

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">
      <div className="footer-container">

        {/* FOOTER MAIN CONTENT */}

        <div className="footer-main">

          {/* BRAND SECTION */}

          <div className="footer-brand">

            <a href="#home" className="footer-logo">
              SJ<span>.</span>
            </a>

            <h3>
              Shantanu <span>Jadhav</span>
            </h3>

            <p>
              Computer Science Engineering student passionate about
              building modern web applications and solving real-world
              problems through technology.
            </p>

            {/* SOCIAL LINKS */}

            <div className="footer-socials">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>

          </div>

          {/* QUICK LINKS */}

          <div className="footer-links">

            <h4>Quick Links</h4>

            <ul>
              {quickLinks.map((item) => (
                <li key={item.name}>
                  <a href={item.link}>
                    {item.name}
                    <FiArrowUpRight />
                  </a>
                </li>
              ))}
            </ul>

          </div>

          {/* CONTACT SECTION */}

          <div className="footer-contact">

            <h4>Let's Connect</h4>

            <p>
              Have an idea, project or opportunity?
              Let's build something meaningful together.
            </p>

            <a href="#contact" className="footer-email">
              Get in Touch
              <FiArrowUpRight />
            </a>

            {/* RESUME DOWNLOAD */}

            <a
              href="/resume/resume.pdf"
              download="Shantanu_Jadhav_Resume.pdf"
              className="footer-resume"
            >
              <FiDownload />
              Download Resume
            </a>

          </div>

        </div>

        {/* DIVIDER */}

        <div className="footer-divider"></div>

        {/* FOOTER BOTTOM */}

        <div className="footer-bottom">

          <p>
            © {new Date().getFullYear()}{" "}
            <span>Shantanu Jadhav</span>. All rights reserved.
          </p>

          <p className="footer-made">
            Designed & Developed with <span>♥</span>
          </p>

          <button
            className="footer-top-btn"
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Back to top"
          >
            <FiArrowUp />
          </button>

        </div>

      </div>
    </footer>
  );
}

export default Footer;

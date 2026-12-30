import { useState, useEffect } from "react";

import {
  FiMenu,
  FiX,
  FiGithub,
  FiLinkedin,
  FiInstagram,
} from "react-icons/fi";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("home");

  const links = [
    { name: "Home", link: "#home" },
    { name: "Skills", link: "#skills" },
    { name: "Projects", link: "#projects" },
    { name: "About", link: "#about" },
    { name: "Contact", link: "#contact" },
  ];

  const socials = [
    {
      name: "GitHub",
      url: "https://github.com/shantanujadhav6565",
      Icon: FiGithub,
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/shantanu-jadhav-137634310/",
      Icon: FiLinkedin,
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/shantanu_jadhav6565/",
      Icon: FiInstagram,
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      let current = "home";

      links.forEach((item) => {
        const section = document.querySelector(item.link);

        if (section && section.getBoundingClientRect().top <= 160) {
          current = item.link.substring(1);
        }
      });

      setActiveLink(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-navbar">
      <a
        href="#home"
        className="site-logo"
        onClick={() => {
          closeMenu();
          setActiveLink("home");
        }}
      >
        Shantanu Jadhav<span>.</span>
      </a>

      <button
        type="button"
        className="site-menu-toggle"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        aria-controls="site-navigation"
      >
        {menuOpen ? <FiX /> : <FiMenu />}
      </button>

      <div
        id="site-navigation"
        className={`site-nav-panel ${menuOpen ? "open" : ""}`}
      >
        <nav className="site-nav-links">
          {links.map((item) => {
            const section = item.link.substring(1);

            return (
              <a
                key={item.name}
                href={item.link}
                className={activeLink === section ? "active" : ""}
                aria-current={activeLink === section ? "location" : undefined}
                onClick={() => {
                  closeMenu();
                  setActiveLink(section);
                }}
              >
                {item.name}
              </a>
            );
          })}
        </nav>

        <div className="site-nav-socials">
          {socials.map(({ name, url, Icon }) => (
            <a
              key={name}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${name} profile`}
              title={name}
              onClick={closeMenu}
            >
              <Icon />
            </a>
          ))}
        </div>
      </div>

      {menuOpen && (
        <button
          type="button"
          className="site-menu-overlay"
          onClick={closeMenu}
          aria-label="Close navigation menu"
        />
      )}
    </header>
  );
}

export default Navbar;

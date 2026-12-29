
import { motion } from "framer-motion";

import {
  FaReact,
  FaNodeJs,
  FaGitAlt,
} from "react-icons/fa";

import {
  SiJavascript,
  SiMongodb,
  SiExpress,
  SiCplusplus,
  SiDocker,
} from "react-icons/si";

import { FiDownload } from "react-icons/fi";

const skills = [
  { name: "React", Icon: FaReact, className: "pill-react" },
  { name: "JavaScript", Icon: SiJavascript, className: "pill-js" },
  { name: "Node.js", Icon: FaNodeJs, className: "pill-node" },
  { name: "MongoDB", Icon: SiMongodb, className: "pill-mongo" },
  { name: "Express", Icon: SiExpress, className: "pill-express" },
  { name: "C++", Icon: SiCplusplus, className: "pill-cpp" },
  { name: "Docker", Icon: SiDocker, className: "pill-docker" },
  { name: "Git", Icon: FaGitAlt, className: "pill-git" },
];

function Hero() {
  return (
    <section className="hero-reference" id="home">

      {/* LEFT CONTENT */}

      <motion.div
        className="hero-left"
        initial={{ opacity: 0, x: -35 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <span className="hero-tag">
          <span className="status-dot"></span>
          COMPUTER ENGINEERING STUDENT
        </span>

        <h1>
          Hi, I'm <span>Shantanu</span>
        </h1>

        <h2>Full Stack Developer</h2>

        <p>
          I build modern, responsive and user-friendly web
          applications. Passionate about problem solving,
          technology and creating meaningful digital
          experiences.
        </p>

        {/* HERO BUTTONS */}

        <div className="hero-actions">

          <a href="#projects" className="hero-primary-btn">
            Explore Projects ↗
          </a>

          <a
            href="/resume/resume.pdf"
            download="Shantanu_Jadhav_Resume.pdf"
            className="hero-resume-btn"
          >
            <FiDownload />
            Download Resume
          </a>

        </div>
      </motion.div>

      {/* RIGHT PROFILE */}

      <div className="hero-profile">

        {/* BACKGROUND CIRCLE */}

        <div className="profile-circle"></div>

        {/* PROFILE PHOTO */}

        <div className="profile-photo-frame">
          <img
            src="/images/profile.png"
            alt="Shantanu Jadhav"
            className="profile-cutout"
          />
        </div>

        {/* FLOATING SKILLS */}

        {skills.map(({ name, Icon, className }, index) => (
          <motion.div
            key={name}
            className={`skill-pill ${className}`}
            animate={{ y: [0, -7, 0] }}
            transition={{
              duration: 3 + index * 0.3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: index * 0.15,
            }}
          >
            <Icon />
            <span>{name}</span>
          </motion.div>
        ))}

      </div>
    </section>
  );
}

export default Hero;

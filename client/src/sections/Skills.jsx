
import { motion } from "framer-motion";

import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
} from "react-icons/fa";

import {
  SiC,
  SiCplusplus,
  SiJavascript,
  SiBootstrap,
  SiMui,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiMongoose,
  SiPostman,
  SiRender,
  SiEjs,
  SiGithub,
} from "react-icons/si";

import "../styles/skills.css";

const skillCategories = [
  {
    number: "01",
    title: "Programming Languages",
    subtitle: "Core programming & problem solving",
    skills: [
      { name: "C", Icon: SiC },
      { name: "C++", Icon: SiCplusplus },
      { name: "JavaScript", Icon: SiJavascript },
    ],
  },
  {
    number: "02",
    title: "Frontend Development",
    subtitle: "Building responsive user interfaces",
    skills: [
      { name: "React.js", Icon: FaReact },
      { name: "HTML5", Icon: FaHtml5 },
      { name: "CSS3", Icon: FaCss3Alt },
      { name: "Bootstrap", Icon: SiBootstrap },
      { name: "Material UI", Icon: SiMui },
    ],
  },
  {
    number: "03",
    title: "Backend Development",
    subtitle: "Server-side development & APIs",
    skills: [
      { name: "Node.js", Icon: FaNodeJs },
      { name: "Express.js", Icon: SiExpress },
      { name: "RESTful APIs", Icon: null },
      { name: "EJS", Icon: SiEjs },
    ],
  },
  {
    number: "04",
    title: "Database Management",
    subtitle: "Data storage & management",
    skills: [
      { name: "MySQL", Icon: SiMysql },
      { name: "MongoDB", Icon: SiMongodb },
      { name: "Mongoose", Icon: SiMongoose },
    ],
  },
  {
    number: "05",
    title: "Tools & Platforms",
    subtitle: "Development workflow & deployment",
    skills: [
      { name: "Git", Icon: FaGitAlt },
      { name: "GitHub", Icon: SiGithub },
      { name: "Postman", Icon: SiPostman },
      { name: "Render", Icon: SiRender },
    ],
  },
];

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">

        <motion.div
          className="skills-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="skills-eyebrow">
            WHAT I WORK WITH
          </span>

          <h2>
            Technical <span>Skills</span>
          </h2>

          <p>
            Technologies, programming languages and tools
            I use to develop applications and solve problems.
          </p>
        </motion.div>

        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <motion.article
              className="skills-card"
              key={category.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.55,
                delay: index * 0.1,
              }}
            >
              <div className="skills-card-top">
                <span className="skills-number">
                  {category.number}
                </span>

                <span className="skills-card-line"></span>
              </div>

              <h3>{category.title}</h3>

              <p className="skills-subtitle">
                {category.subtitle}
              </p>

              <div className="skills-items">
                {category.skills.map(({ name, Icon }) => (
                  <div className="skill-chip" key={name}>
                    {Icon && <Icon className="skill-chip-icon" />}
                    <span>{name}</span>
                  </div>
                ))}
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          className="skills-bottom-text"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="skills-bottom-dot"></span>
          Always learning. Always building. Always improving.
        </motion.div>

      </div>
    </section>
  );
}

export default Skills;
import { motion } from "framer-motion";

import { FaHtml5, FaCss3Alt, FaReact, FaNodeJs } from "react-icons/fa";
import {
  SiC,
  SiCplusplus,
  SiJavascript,
  SiBootstrap,
  SiEjs,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiMongoose,
  SiGit,
  SiGithub,
  SiDocker,
  SiPostman,
  SiRender,
} from "react-icons/si";

import "../styles/skills.css";

const skillCategories = [
  {
    title: "Programming Languages",
    skills: [
      { name: "C", Icon: SiC, color: "#A8B9CC" },
      { name: "C++", Icon: SiCplusplus, color: "#00599C" },
      { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
    ],
  },
  {
    title: "Web Technologies",
    skills: [
      { name: "HTML5", Icon: FaHtml5, color: "#E34F26" },
      { name: "CSS3", Icon: FaCss3Alt, color: "#1572B6" },
      { name: "Bootstrap", Icon: SiBootstrap, color: "#7952B3" },
      { name: "React.js", Icon: FaReact, color: "#61DAFB" },
      { name: "EJS", Icon: SiEjs, color: "#B4CA65" },
    ],
  },
  {
    title: "Backend & Database",
    skills: [
      { name: "Node.js", Icon: FaNodeJs, color: "#339933" },
      { name: "Express.js", Icon: SiExpress, color: "#FFFFFF" },
      { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
      { name: "Mongoose", Icon: SiMongoose, color: "#880000" },
      { name: "MySQL", Icon: SiMysql, color: "#4479A1" },
    ],
  },
  {
    title: "Tools & Platforms",
    skills: [
      { name: "Git", Icon: SiGit, color: "#F05032" },
      { name: "GitHub", Icon: SiGithub, color: "#FFFFFF" },
      { name: "Docker", Icon: SiDocker, color: "#2496ED" },
      { name: "Postman", Icon: SiPostman, color: "#FF6C37" },
      { name: "Render", Icon: SiRender, color: "#FFFFFF" },
    ],
  },
];

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">
        <motion.div
          className="skills-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="skills-eyebrow">MY TECH STACK</span>
          <h2>
            Skills & <span>Technologies</span>
          </h2>
          <p>
            Technologies and tools I use to build, develop and deploy
            web applications.
          </p>
        </motion.div>

        <div className="skills-list">
          {skillCategories.map((category, index) => (
            <motion.div
              className="skills-category"
              key={category.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <h3>{category.title}</h3>

              <div className="skills-chips">
                {category.skills.map(({ name, Icon, color }) => (
                  <div className="skill-chip" key={name}>
                    <span className="skill-logo-wrap">
                      <Icon
                        className="skill-chip-icon"
                        style={{ color }}
                        aria-hidden="true"
                      />
                    </span>
                    <span className="skill-chip-name">{name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;

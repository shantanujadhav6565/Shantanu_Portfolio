import { motion } from "framer-motion";
import {
  FiUser,
  FiCode,
  FiBookOpen,
  FiTarget,
  FiCheckCircle,
} from "react-icons/fi";

import "../styles/about.css";

function About() {
  const highlights = [
    {
      icon: <FiCode />,
      title: "Full Stack Development",
      description:
        "Creating web applications using React.js, Node.js and MongoDB.",
    },
    {
      icon: <FiBookOpen />,
      title: "DSA & Problem Solving",
      description:
        "Practicing Data Structures and Algorithms to improve logical thinking.",
    },
    {
      icon: <FiTarget />,
      title: "Career Focused",
      description:
        "Continuously learning new technologies and improving development skills.",
    },
  ];

  const education = [
    {
      degree: "B.Tech - Computer Science & Engineering",
      college: "Vishwakarma University, Pune",
      score: "CGPA: 7.75",
      year: "Currently Pursuing",
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      college: "Dr. Chandrabhanu Sonvane Jr. College, Ukkadgaon",
      score: "76.33%",
      year: "2024",
    },
    {
      degree: "Secondary School Certificate (SSC)",
      college: "Chhatrapati Shivaji Vidyalaya, Jawalgaon",
      score: "91.2%",
      year: "2022",
    },
  ];

  return (
    <section className="about-section" id="about">
      <div className="about-container">

        {/* SECTION HEADING */}
        <motion.div
          className="about-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="about-subtitle">GET TO KNOW ME</span>

          <h2>
            About <span>Me</span>
          </h2>

          <p>
            A little introduction about myself and my journey.
          </p>
        </motion.div>

        {/* ABOUT CONTENT */}
        <div className="about-main">

          <motion.div
            className="about-info"
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="about-icon">
              <FiUser />
            </div>

            <h3>I'm Shantanu Jadhav</h3>

            <p>
              I'm a Computer Science Engineering student at
              <strong> Vishwakarma University, Pune.</strong>
              I am passionate about Full Stack Development and
              building practical web applications.
            </p>

            <p>
              Currently, I'm working on projects like StayNest
              and VeloCity while improving my programming,
              problem-solving and development skills.
            </p>
          </motion.div>

          {/* HIGHLIGHTS */}
          <div className="about-highlights">
            {highlights.map((item, index) => (
              <motion.div
                className="about-highlight-card"
                key={index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.15,
                }}
              >
                <div className="highlight-icon">
                  {item.icon}
                </div>

                <div>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* EDUCATION SECTION */}
        <motion.div
          className="education-section"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="education-heading">
            <span className="about-subtitle">
              MY ACADEMIC BACKGROUND
            </span>

            <h3>
              Education <span>Journey</span>
            </h3>
          </div>

          <div className="education-content">

            {/* UNIVERSITY IMAGE */}
            <div className="university-image">
              <img
                src="/images/VU.jpg"
                alt="Vishwakarma University Pune Campus"
              />

              <div className="university-image-overlay">
                <h4>Vishwakarma University</h4>
                <p>Pune, Maharashtra</p>
              </div>
            </div>

            {/* EDUCATION CARDS */}
            <div className="education-list">
              {education.map((item, index) => (
                <motion.div
                  className="education-card"
                  key={index}
                  initial={{ opacity: 0, x: 25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.15,
                  }}
                >
                  <div className="education-card-icon">
                    <FiCheckCircle />
                  </div>

                  <div className="education-details">
                    <h4>{item.degree}</h4>

                    <p>{item.college}</p>

                    <div className="education-meta">
                      <span>{item.score}</span>
                      <span>{item.year}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default About;

import { motion } from "framer-motion";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaCheckCircle,
  FaCode,
  FaBus,
  FaMapMarkerAlt,
  FaTicketAlt,
} from "react-icons/fa";

import "../styles/projects.css";

const projects = [
  {
    number: "01",
    title: "StayNest",
    category: "FULL STACK WEB APPLICATION",
    description:
      "StayNest is a full-stack accommodation listing platform where users can explore properties, create listings and manage their own accommodations through a secure authentication system.",
    technologies: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "EJS",
      "Bootstrap",
    ],
    features: [
      "User Authentication & Authorization",
      "Create, Read, Update and Delete Listings",
      "Image Upload & Cloud Image Management",
      "Session-Based Access Control",
      "Responsive User Interface",
    ],
    githubLink:
      "https://github.com/shantanujadhav6565/StayNest",
    liveLink:
      "https://staynest-34ll.onrender.com/listings",
    status: "LIVE",
    statusType: "live",
    statusDescription: "Successfully deployed and accessible online.",
    previewType: "staynest",
    previewTitle: "Find Your Perfect Stay.",
    previewDescription: "Discover places that feel like home.",
  },
  {
    number: "02",
    title: "VeloCity",
    category: "MERN STACK TRANSPORT APPLICATION",
    description:
      "VeloCity is a smart passenger transportation application inspired by PMPML services. It aims to make public transport easier through route discovery, nearby stops, live bus tracking and digital ticketing.",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Leaflet Maps",
      "REST APIs",
    ],
    features: [
      "Bus Route Search & Route Information",
      "Nearby Bus Stops",
      "Live Bus Tracking & Arrival Prediction",
      "Digital Ticket Booking with QR Code",
      "Passenger, Admin, Driver & Conductor Roles",
      "Crowd & Boarding Management",
    ],
    githubLink:
      "https://github.com/shantanujadhav6565/VeloCity-Passenger",
    liveLink: null,
    status: "IN DEVELOPMENT",
    statusType: "development",
    statusDescription:
      "Currently under development as a college major project.",
    previewType: "velocity",
    previewTitle: "Smart Public Transport.",
    previewDescription: "Your journey, smarter and simpler.",
  },
];

const stayImages = [
  {
    name: "Cozy Apartment",
    image:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&auto=format&fit=crop&q=85",
  },
  {
    name: "Modern Villa",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&auto=format&fit=crop&q=85",
  },
  {
    name: "Luxury Stay",
    image:
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=600&auto=format&fit=crop&q=85",
  },
];

function StayNestPreview() {
  return (
    <>
      <div className="preview-search">
        <span>Explore accommodations</span>
        <span className="preview-search-icon">⌕</span>
      </div>

      <div className="preview-cards stay-cards">
        {stayImages.map((item) => (
          <div className="preview-card" key={item.name}>
            <div className="stay-photo">
              <img src={item.image} alt={item.name} loading="lazy" />
            </div>
            <span>{item.name}</span>
          </div>
        ))}
      </div>
    </>
  );
}

function VeloCityPreview() {
  return (
    <>
      <div className="velocity-search">
        <FaMapMarkerAlt />
        <span>Where do you want to go?</span>
        <span className="velocity-search-arrow">→</span>
      </div>

      <div className="velocity-preview-cards">
        <div className="velocity-mini-card">
          <div className="velocity-mini-icon route-icon">
            <FaMapMarkerAlt />
          </div>
          <span>Route Search</span>
          <small>Find your bus route</small>
        </div>

        <div className="velocity-mini-card">
          <div className="velocity-map-visual">
            <span className="map-route-line"></span>
            <span className="map-point point-one"></span>
            <span className="map-point point-two"></span>
            <span className="map-bus"><FaBus /></span>
          </div>
          <span>Live Tracking</span>
          <small>Track buses on map</small>
        </div>

        <div className="velocity-mini-card">
          <div className="velocity-mini-icon ticket-icon">
            <FaTicketAlt />
          </div>
          <span>Digital Tickets</span>
          <small>QR-based ticketing</small>
        </div>
      </div>
    </>
  );
}

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">

        <motion.div
          className="projects-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="projects-eyebrow">MY RECENT WORK</span>

          <h2>
            Featured <span>Projects</span>
          </h2>

          <p>
            Explore the applications I've built using modern
            technologies, focusing on functionality, performance
            and real-world problem solving.
          </p>
        </motion.div>

        <div className="projects-list">
          {projects.map((project, index) => (
            <motion.article
              className="project-card"
              key={project.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
            >
              <div className="project-visual">
                <div className={`project-window ${project.previewType}`}>
                  <div className="project-window-top">
                    <div className="window-dots">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>

                    <span className="window-title">
                      {project.title}
                    </span>
                  </div>

                  <div className="project-preview">
                    <span className="preview-label">
                      PROJECT PREVIEW
                    </span>

                    <h3>{project.previewTitle}</h3>
                    <p>{project.previewDescription}</p>

                    {project.previewType === "staynest" ? (
                      <StayNestPreview />
                    ) : (
                      <VeloCityPreview />
                    )}
                  </div>
                </div>

                <span className="project-visual-number">
                  {project.number}
                </span>
              </div>

              <div className="project-content">
                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.title}</h3>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="project-tech">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-features">
                  <h4>Key Features</h4>

                  <ul>
                    {project.features.map((feature) => (
                      <li key={feature}>
                        <span className="feature-arrow">↗</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="project-actions">
                  {project.liveLink && (
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noreferrer"
                      className="project-live-btn"
                    >
                      Live Demo
                      <FaExternalLinkAlt />
                    </a>
                  )}

                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noreferrer"
                    className="project-github-btn"
                  >
                    <FaGithub />
                    Source Code
                  </a>
                </div>

                <div className="project-status">
                  <div className="project-status-heading">
                    <span className="project-status-icon">
                      {project.statusType === "live" ? (
                        <FaCheckCircle />
                      ) : (
                        <FaCode />
                      )}
                    </span>
                    <span>PROJECT STATUS</span>
                  </div>

                  <span
                    className={`project-status-badge ${project.statusType}`}
                  >
                    <span className="status-indicator"></span>
                    {project.status}
                  </span>

                  <p>{project.statusDescription}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
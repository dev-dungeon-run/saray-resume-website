import { useState } from "react";
import { FaEnvelope, FaPhone, FaGithub, FaLinkedin } from "react-icons/fa";
import Navbar from "../../shared/navbar/Navbar.jsx";
import Modal from "../../shared/modal/Modal.jsx";
import ProjectCard from "./ProjectCard.jsx";
import { CONTACT, PROJECTS } from "./projectsData.js";
import "./Projects.css";

const CONTACT_ID = "contact";

// Links inside a card shouldn't also open that card's pop-up
const stopCardClick = (e) => e.stopPropagation();

function Projects() {
  const [selectedId, setSelectedId] = useState(null);
  const closeModal = () => setSelectedId(null);

  const selectedProject = PROJECTS.find((p) => p.id === selectedId);
  const byGroup = (group) => PROJECTS.filter((p) => p.group === group);

  const renderProject = (project) => (
    <ProjectCard
      key={project.id}
      image={project.image}
      tiled={project.tiled}
      grow={project.grow}
      onOpen={() => setSelectedId(project.id)}
    >
      <h1>{project.tech}</h1>
      <h2>{project.name}</h2>
      <a
        href={project.url}
        target="_blank"
        rel="noreferrer"
        className="view-project-button"
        onClick={stopCardClick}
      >
        View Project
      </a>
    </ProjectCard>
  );

  return (
    <div className="projects-page">
      <Navbar />

      <main className="projects-container">
        <div className="projects-grid">
          {/* Left column: "All Projects" header + contact card */}
          <section className="projects-column projects-column--profile" aria-label="About me">
            {/* Placeholder: not wired to an action yet */}
            <button type="button" className="all-projects-button">
              <span>All Projects</span>
            </button>

            <ProjectCard
              image={CONTACT.image}
              className="contact-card"
              onOpen={() => setSelectedId(CONTACT_ID)}
            >
              <h1>{CONTACT.name}</h1>

              <p className="contact-card__summary">{CONTACT.summary}</p>

              <div className="contact-card__links">
                <a href={`mailto:${CONTACT.email}`} onClick={stopCardClick}>
                  {/* <wbr> lets a long address wrap neatly at the "@" on narrow cards */}
                  <FaEnvelope aria-hidden="true" />
                  <span>
                    {CONTACT.email.split("@")[0]}
                    <wbr />@{CONTACT.email.split("@")[1]}
                  </span>
                </a>
                <a href={CONTACT.phone.href} onClick={stopCardClick}>
                  <FaPhone aria-hidden="true" /> {CONTACT.phone.label}
                </a>
                <a href={CONTACT.github.href} target="_blank" rel="noreferrer" onClick={stopCardClick}>
                  <FaGithub aria-hidden="true" /> {CONTACT.github.label}
                </a>
                <a href={CONTACT.linkedin.href} target="_blank" rel="noreferrer" onClick={stopCardClick}>
                  <FaLinkedin aria-hidden="true" /> {CONTACT.linkedin.label}
                </a>
              </div>
            </ProjectCard>
          </section>

          {/* Middle column: one large featured card above two smaller ones */}
          <section className="projects-column projects-column--featured" aria-label="Featured projects">
            <div className="projects-row projects-row--top">{byGroup("featured-top").map(renderProject)}</div>
            <div className="projects-row projects-row--bottom">{byGroup("featured-bottom").map(renderProject)}</div>
          </section>

          {/* Right column: stacked smaller cards */}
          <section className="projects-column projects-column--side" aria-label="More projects">
            {byGroup("side").map(renderProject)}
          </section>
        </div>
      </main>

      {selectedId === CONTACT_ID && (
        <Modal title={CONTACT.name} onClose={closeModal}>
          <p>{CONTACT.summary}</p>
        </Modal>
      )}

      {selectedProject && (
        <Modal title={selectedProject.modalTitle} onClose={closeModal}>
          <p>{selectedProject.description}</p>
        </Modal>
      )}
    </div>
  );
}

export default Projects;

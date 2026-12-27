import { useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { FiGithub } from "react-icons/fi";
import ProjectVisual from "./ProjectVisual";
import "./projects.css";

export default function ProjectCard({ project, featured = false }) {
  const { id, name, tech, summary, description, github, frontend, live } = project;
  const dialog = useRef(null);
  const Heading = featured ? "h3" : "h2";

  return (
    <article className={featured ? "project" : "project archive-project"}>
      {featured && <ProjectVisual name={name} />}
      <Heading>
        <button className="project-open" aria-haspopup="dialog"
          aria-label={`View ${name} details`} onClick={() => dialog.current.showModal()}>
          {name} <ArrowUpRight size={21} aria-hidden="true" />
        </button>
      </Heading>
      <p className="project-summary">{summary ?? description}</p>
      <ul className="tech-preview" aria-label="Key technologies">
        {tech.slice(0, 3).map(item => <li key={item}>{item}</li>)}
      </ul>
      <dialog className="project-info" ref={dialog} aria-labelledby={`title-${id}`}
        onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
        <div className="project-detail">
          <button aria-label="Close details" className="close" onClick={() => dialog.current.close()}>
            <X size={22} />
          </button>
          <h2 id={`title-${id}`}>{name}</h2>
          <p>{description}</p>
          <h3>Built with</h3>
          <ul>{tech.map(item => <li key={item}>{item}</li>)}</ul>
          <div className="project-actions">
            {live && <a className="button button-primary" href={live} target="_blank" rel="noopener noreferrer">
              {name === "MeSarva" ? "Open MeSarva" : "Live demo"} <ArrowUpRight size={18} />
            </a>}
            {github && <a className="button button-secondary" href={github} target="_blank" rel="noopener noreferrer">
              <FiGithub size={18} /> {frontend ? "Backend" : "Source code"}
            </a>}
            {frontend && <a className="button button-secondary" href={frontend} target="_blank" rel="noopener noreferrer">
              <FiGithub size={18} /> Frontend
            </a>}
          </div>
        </div>
      </dialog>
    </article>
  );
}

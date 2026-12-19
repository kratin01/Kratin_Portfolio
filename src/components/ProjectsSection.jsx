import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import projects from "../data/projects.json";
import ProjectCard from "./ProjectCard";

const featured = projects.filter(project => project.featured).slice(0, 3);

export default function ProjectsSection() {
  return (
    <section className="wrap section-block work" id="projects" aria-labelledby="work-title">
      <div className="work-header">
        <h2 className="section-title" id="work-title">Selected work<span className="accent">.</span></h2>
        <Link className="text-link" to="/projects">
          All projects <ArrowRight size={18} />
        </Link>
      </div>
      <div className="projects-grid">
        {featured.map(project => <ProjectCard key={project.id} project={project} featured />)}
      </div>
    </section>
  );
}

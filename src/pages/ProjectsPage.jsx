import { useState } from "react";
import { Search } from "lucide-react";
import projects from "../data/projects.json";
import ProjectCard from "../components/ProjectCard";
import BackButton from "../components/BackButton";

const sorted = [...projects].sort((a, b) => b.id - a.id);
const normalize = value => value.toLowerCase().replace(/[.\s_-]/g, "");

export default function ProjectsPage() {
  const [query, setQuery] = useState("");
  const results = sorted.filter(project =>
    [project.name, ...project.tech].some(item => normalize(item).includes(normalize(query)))
  );

  return (
    <main className="wrap archive">
      <BackButton />
      <div className="work-header">
        <h1 className="section-title">All projects<span className="accent">.</span></h1>
        <label className="project-search">
          <Search size={19} aria-hidden="true" />
          <input type="search" placeholder="Search by project or technology"
            aria-label="Search by project or technology" value={query}
            onChange={event => setQuery(event.target.value)} />
        </label>
      </div>
      <p role="status" className="sr-only">{results.length} projects</p>
      {results.length ? (
        <div className="projects-grid">
          {results.map(project => <ProjectCard key={project.id} project={project} />)}
        </div>
      ) : (
        <div className="no-results">
          <p>No matching projects.</p>
          <button className="text-link" onClick={() => setQuery("")}>Clear search</button>
        </div>
      )}
    </main>
  );
}

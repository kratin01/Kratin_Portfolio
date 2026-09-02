import React from 'react';
import projects from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import BackButton from '../components/BackButton';

export default function ProjectsPage() {
  // Sorted copy, because Array.sort mutates the imported module object.
  const sorted = React.useMemo(
    () => [...projects].sort((a, b) => b.id - a.id),
    []
  );

  return (
    <section className="bg-canvas text-ink min-h-screen py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 sm:mb-10">
          <BackButton />
        </div>

        <h1 style={{fontFamily:'Poppins'}} className="text-3xl sm:text-4xl md:text-6xl font-bold mb-8 sm:mb-10 text-center heading-gradient">
          PROJECTS ARCHIVE
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {sorted.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
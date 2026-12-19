import { about, education, experience, problemsSolved } from "../data/profile";
import projects from "../data/projects.json";
import "./lower.css";

export default function AboutSection() {
  return (
    <section id="about" className="wrap section-block" aria-labelledby="about-title">
      <div className="profile-columns">
        <div>
          <h2 id="about-title" className="section-title">
            About <em>me</em><span className="accent">.</span>
          </h2>
          <div className="profile-copy">
            {about.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <dl className="profile-stats">
            <div>
              <dt>Problems solved</dt>
              <dd>{problemsSolved}<span className="accent">+</span></dd>
            </div>
            <div>
              <dt>Projects</dt>
              <dd>{projects.length}</dd>
            </div>
            <div>
              <dt>Technologies</dt>
              <dd>20<span className="accent">+</span></dd>
            </div>
          </dl>
        </div>

        <div className="profile-history">
          <h3>Experience</h3>
          {experience.map(job => (
            <div key={job.role} className="profile-entry">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <h4>{job.role} <span>· {job.company}</span></h4>
                <span>{job.period}</span>
              </div>
            </div>
          ))}
          <h3>Education</h3>
          {education.map(school => (
            <div key={school.name} className="profile-entry">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <h4>{school.name}</h4>
                <span>{school.period}</span>
              </div>
              <p>{school.degree} · {school.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

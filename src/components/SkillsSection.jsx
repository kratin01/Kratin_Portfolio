import { Braces, BrainCircuit, Database, PanelsTopLeft, Wrench } from "lucide-react";
import { skills } from "../data/profile";
import "./lower.css";

const icons = {
  Languages: Braces,
  "Generative AI": BrainCircuit,
  "Web & APIs": PanelsTopLeft,
  Databases: Database,
  "Tools & cloud": Wrench,
};

export default function SkillsSection() {
  return (
    <section id="skills" className="wrap section-block" aria-labelledby="skills-title">
      <h2 id="skills-title" className="section-title">
        Tech stack<span className="accent">.</span>
      </h2>
      <dl className="skill-list">
        {Object.entries(skills).map(([category, tools]) => {
          const Icon = icons[category] ?? Braces;
          return (
            <div className="skill-row" key={category}>
              <dt>
                <Icon size={20} strokeWidth={1.8} className="accent" aria-hidden="true" />
                {category}
              </dt>
              <dd>
                <ul className="flex flex-wrap gap-x-6 gap-y-2">
                  {tools.map(tool => <li key={tool}>{tool}</li>)}
                </ul>
              </dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}

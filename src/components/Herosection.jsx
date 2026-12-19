import { ArrowDown, ArrowUpRight } from "lucide-react";
import Portrait from "./Portrait";
import { resumeUrl } from "../data/profile";

export default function HeroSection() {
  return (
    <section id="home" className="hero" aria-labelledby="intro-name">
      <Portrait />
      <h1 id="intro-name">Kratin <em>Aggarwal</em></h1>
      <p className="role">Software developer at <strong>OpenText</strong></p>
      <div className="intro-actions">
        <a href="#projects">View projects <ArrowDown /></a>
        <a href={resumeUrl}
          target="_blank" rel="noopener noreferrer">Resume <ArrowUpRight /></a>
      </div>
    </section>
  );
}

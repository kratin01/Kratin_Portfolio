import { useEffect, useState } from "react";
import { ArrowUpRight, Braces, House, Layers, Mail, Moon, Sun, Terminal, UserRound } from "lucide-react";
import { Link } from "react-router-dom";
import profiles from "../data/social.json";

const sections = [
  { title: "Home", icon: House },
  { title: "Projects", icon: Layers },
  { title: "About", icon: UserRound },
  { title: "Skills", icon: Braces },
  { title: "Contact", icon: Mail },
];

export default function Navbar({ replayIntro }) {
  const [active, setActive] = useState("home");
  const [light, setLight] = useState(() => document.documentElement.classList.contains("light"));

  function toggleTheme() {
    const next = !light;
    setLight(next);
    document.documentElement.classList.toggle("light", next);
    try {
      localStorage.setItem("portfolio.theme", next ? "light" : "dark");
    } catch { /* Keep using the selected theme if storage is unavailable. */ }
  }

  useEffect(() => {
    const elements = sections.map(item => document.getElementById(item.title.toLowerCase()));
    function updateSection() {
      const bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const section = elements.findLast(el => el.getBoundingClientRect().top <= window.innerHeight * .35);
      setActive(bottom ? "contact" : section?.id ?? "home");
    }
    updateSection();
    window.addEventListener("scroll", updateSection, { passive: true });
    window.addEventListener("resize", updateSection);
    return () => {
      window.removeEventListener("scroll", updateSection);
      window.removeEventListener("resize", updateSection);
    };
  }, []);

  const themeLabel = light ? "Switch to dark mode" : "Switch to light mode";
  return (
    <header className="site-header">
      <button className="wave-mark" onClick={replayIntro} aria-label="Replay intro" title="Replay intro">
        <img src="/ka.svg" width="36" height="36" alt="" />
      </button>
      <div className="top-links">
        {profiles[0].links.map(({name, url}) => (
          <a key={name} href={url} target="_blank" rel="noopener noreferrer">
            {name} <ArrowUpRight size={15} />
          </a>
        ))}
        <button onClick={toggleTheme} aria-label={themeLabel} title={themeLabel}>
          {light ? <Moon size={19} /> : <Sun size={20} />}
        </button>
      </div>
      <nav aria-label="Main" className="dock">
        {sections.map(section => {
          const { title, icon: Icon } = section;
          const id = title.toLowerCase();
          return (
            <a key={id} aria-label={title} href={`#${id}`} aria-current={active === id ? "location" : undefined}>
              <Icon /><span>{title}</span>
            </a>
          );
        })}
        <Link aria-label="Open terminal" className="terminal-link" to="/cli">
          <Terminal /><span>Terminal</span>
        </Link>
      </nav>
    </header>
  );
}

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiGithub,
  FiExternalLink,
  FiHome,
  FiLinkedin,
  FiMail,
  FiFileText,
  FiTerminal,
  FiCornerDownLeft,
} from "react-icons/fi";
import { SiLeetcode, SiCodeforces, SiCodechef } from "react-icons/si";
import { FaEarlybirds } from "react-icons/fa6";
import projects from "../data/projects.json";
import socialData from "../data/social.json";
import { email } from "../data/contact";
import { about, education, experience, problemsSolved, resumeUrl, skills } from "../data/profile";
import BackButton from "../components/BackButton";

const iconMap = {
  FiGithub,
  FiLinkedin,
  FaEarlybirds,
  SiLeetcode,
  SiCodeforces,
  SiCodechef,
};

// Command definitions
const commands = {
  help: {
    description: "Show this help message",
    aliases: ["h", "?"],
    fn: () => (
      <div className="space-y-2">
        {Object.entries(commands).map(([cmd, details]) => (
          <div key={cmd} className="flex flex-col sm:flex-row">
            <span className="w-full sm:w-48 text-[#ff8974]">
              {cmd} {details.aliases && `(${details.aliases.join(", ")})`}
            </span>
            <span className="flex-1 text-stone-300 mt-1 sm:mt-0">
              {details.description}
            </span>
          </div>
        ))}
      </div>
    ),
  },
  about: {
    description: "Display information about me",
    aliases: ["a"],
    fn: () => (
      <div className="space-y-3">
        {about.map(paragraph => (
          <p key={paragraph} className="text-sm leading-relaxed">{paragraph}</p>
        ))}
        <p className="text-[#ff8974]">{problemsSolved}+ coding problems solved</p>
      </div>
    ),
  },
  skills: {
    description: "List my technical skills",
    aliases: ["s"],
    fn: () => (
      <div className="space-y-4">
        {Object.entries(skills).map(([category, items]) => (
          <div key={category}>
            <p className="text-[#ff8974] font-medium">
              {category}
            </p>
            <div className="flex flex-wrap gap-2 mt-2">
              {items.map((skill) => (
                <span
                  key={skill}
                  className="px-2 py-1 bg-white/5 rounded text-xs sm:text-sm break-words"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    ),
  },

  projects: {
    description: "List my projects",
    aliases: ["p", "ls"],
    fn: () => (
      <div className="space-y-4 sm:space-y-6">
        {projects.map((project) => (
          <div
            key={project.id}
            className="p-3 sm:p-4 bg-stone-900/50 rounded-lg border border-stone-700"
          >
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3">
              <h3 className="text-lg sm:text-xl font-bold text-[#ff8974] break-words">
                {project.name}
              </h3>
              <div className="flex gap-2 flex-shrink-0">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-stone-800 hover:bg-stone-700 transition-colors touch-manipulation"
                  aria-label={`View ${project.name}${project.frontend ? " backend" : ""} on GitHub`}
                >
                  <FiGithub />
                </a>
                {project.frontend && (
                  <a href={project.frontend} target="_blank" rel="noopener noreferrer"
                    className="p-2 rounded-full bg-stone-800 hover:bg-stone-700 transition-colors"
                    aria-label={`View ${project.name} frontend on GitHub`} title="Frontend">
                    <FiTerminal />
                  </a>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full bg-stone-800 hover:bg-stone-700 transition-colors touch-manipulation"
                    aria-label={`View ${project.name} live demo`}
                  >
                    <FiExternalLink />
                  </a>
                )}
              </div>
            </div>
            <p className="mt-2 text-stone-300 text-sm leading-relaxed">
              {project.description}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-1 bg-stone-800 rounded text-xs"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    ),
  },
  exp: {
    description: "Show my work experience",
    aliases: ["experience", "e"],
    fn: () => (
      <div className="space-y-4 sm:space-y-6">
        {experience.map((job, index) => (
          <div key={index}>
            <div className="p-3 sm:p-5 bg-stone-900/50 rounded-xl border border-stone-700">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base sm:text-lg font-bold text-[#ff8974] break-words">
                  {job.role}
                </h3>
                {job.current && (
                  <span className="px-2 py-0.5 bg-white/5 border border-white/15 rounded-full text-[10px] sm:text-xs uppercase tracking-wider">
                    current
                  </span>
                )}
              </div>
              <p className="mt-2 text-stone-200 text-sm leading-relaxed">
                {job.company}
              </p>
              <div className="mt-3">
                <span className="px-2 sm:px-3 py-1 bg-stone-800 rounded-full text-xs sm:text-sm">
                  {job.period}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    ),
  },
  edu: {
    description: "Show my education",
    fn: () => (
      <div className="space-y-4 sm:space-y-6">
        {education.map((edu, index) => (
          <div key={index}>
            <div className="p-3 sm:p-5 bg-stone-900/50 rounded-xl border border-stone-700">
              <h3 className="text-base sm:text-lg font-bold text-[#ff8974] break-words">
                {edu.degree}
              </h3>
              <p className="mt-2 text-stone-200 text-sm leading-relaxed">
                  {edu.institution ?? edu.name}
              </p>
              <div className="mt-3 flex flex-wrap gap-2 sm:gap-3 items-center">
                <span className="px-2 sm:px-3 py-1 bg-stone-800 rounded-full text-xs sm:text-sm">
                  {edu.period}
                </span>
                <span className="px-2 sm:px-3 py-1 bg-white/5 rounded-full text-xs sm:text-sm border border-white/15">
                  {edu.detail}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    ),
  },
  contact: {
    description: "Display contact information",
    aliases: ["c"],
    fn: () => (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
        <a
          href={`mailto:${email}`}
          className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-stone-800/50 hover:bg-stone-700/50 rounded-xl border border-stone-700 transition-all duration-200 hover:border-[#ff8974] group touch-manipulation min-h-[60px]"
          aria-label="Send email to Kratin Aggarwal"
        >
          <div className="p-2 sm:p-3 bg-stone-900 rounded-lg group-hover:bg-white/10 flex-shrink-0">
            <FiMail className="text-lg sm:text-xl text-[#ff8974]" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-stone-200 text-sm sm:text-base">
              Email
            </p>
            <p className="text-xs sm:text-sm text-stone-400">
              {email}
            </p>
          </div>
          <FiExternalLink className="text-stone-500 group-hover:text-[#ff8974] flex-shrink-0" />
        </a>

        <div className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-stone-800/50 rounded-xl border border-stone-700 min-h-[60px]">
          <div className="p-2 sm:p-3 bg-stone-900 rounded-lg flex-shrink-0">
            <div className="text-lg sm:text-xl text-[#ff8974] w-4 sm:w-5 h-4 sm:h-5 flex items-center justify-center font-bold">
              +91
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-stone-200 text-sm sm:text-base">
              Phone
            </p>
            <p className="text-xs sm:text-sm text-stone-400">8750281658</p>
          </div>
        </div>
      </div>
    ),
  },
  social: {
    description: "Show social media links",
    aliases: ["so"],
    fn: () => (
      <div className="space-y-4 sm:space-y-6">
        {socialData.map((section) => (
          <div key={section.category} className="space-y-3">
            <h3 className="text-lg sm:text-xl font-bold text-[#ff8974] pb-2 border-b border-stone-700">
              {section.category}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {section.links.map(({ name, url, icon }) => {
                const IconComponent = iconMap[icon] || FiGithub;
                return (
                  <a
                    key={name}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-stone-800/50 hover:bg-stone-700/50 rounded-xl border border-stone-700 transition-all duration-200 hover:border-[#ff8974] touch-manipulation min-h-[60px]"
                    aria-label={`Visit ${name}`}
                  >
                    <div className="p-2 bg-stone-900 rounded-lg group-hover:bg-white/10 transition-colors flex-shrink-0">
                      <IconComponent className="text-lg sm:text-xl text-[#ff8974] group-hover:text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-stone-200 truncate text-sm sm:text-base">
                        {name}
                      </p>
                      <p className="text-xs sm:text-sm text-stone-400">
                        {url.replace(/^https?:\/\/(www\.)?/, "")}
                      </p>
                    </div>
                    <FiExternalLink className="text-stone-500 group-hover:text-[#ff8974] flex-shrink-0" />
                  </a>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    ),
  },
  version: {
    description: "Show CLI version",
    aliases: ["v"],
    fn: () => (
      <div className="p-3 bg-stone-900/50 rounded-lg border border-stone-700">
        <p className="text-sm sm:text-base">CLI Portfolio v1.0.1</p>
        <p className="text-xs sm:text-sm text-stone-400">
          Built with React, Tailwind CSS, and Framer Motion
        </p>
      </div>
    ),
  },
  clear: {
    description: "Clear the terminal",
    aliases: ["cls"],
    fn: () => null,
  },
  gui: {
    description: "Switch to GUI mode",
    aliases: ["g"],
    fn: () => (
      <div className="p-3 bg-white/5 rounded-lg border border-white/10">
        <p className="text-[#ff8974] text-sm sm:text-base">
          Return to the main portfolio
        </p>
        <div className="mt-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 bg-stone-100 text-stone-900 hover:bg-[#ff8974] rounded transition-colors text-sm sm:text-base touch-manipulation min-h-[44px]"
          >
            <FiHome /> Go to Portfolio
          </Link>
        </div>
      </div>
    ),
  },
  resume: {
    description: "View my resume",
    fn: () => (
      <div className="p-3 sm:p-4 bg-white/5 rounded-lg border border-white/10">
        <p className="text-[#ff8974] text-sm sm:text-base">
          My latest résumé is in this Google Drive folder.
        </p>
        <div className="mt-3">
          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 bg-stone-100 text-stone-900 hover:bg-[#ff8974] rounded transition-colors text-sm sm:text-base touch-manipulation min-h-[44px]"
            aria-label="Open resume in new tab"
          >
            <FiFileText /> Open Resume
          </a>
        </div>
      </div>
    ),
  },
};

const shortcuts = [
  ["help", "Help"],
  ["about", "About"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["contact", "Contact"],
  ["gui", "GUI mode"],
];

const commandList = Object.entries(commands);

export default function CLIMode() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [suggestions, setSuggestions] = useState("");
  const [time, setTime] = useState(() => new Date());
  const inputRef = useRef(null);
  const logRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: fine)").matches) {
      inputRef.current.focus({ preventScroll: true });
    }
    const timer = setInterval(() => setTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  // Keep the latest command in view even when its output fills several screens.
  useLayoutEffect(() => {
    const log = logRef.current;
    if (log.lastElementChild) {
      log.scrollTop = log.lastElementChild.offsetTop - log.firstElementChild.offsetTop;
    }
  }, [history]);

  function runCommand(value) {
    const line = value.trim();
    if (!line) return;

    const [word] = line.split(/\s+/, 1);
    const cmd = word.toLowerCase();
    const match = commandList.find(
      ([name, details]) => name === cmd || details.aliases?.includes(cmd)
    );

    setCommandHistory((previous) => [...previous, line]);
    setHistoryIndex(-1);
    setSuggestions("");
    setInput("");

    if (match?.[0] === "clear") {
      setHistory([]);
      return;
    }

    const output = match ? match[1].fn() : (
      <p className="text-[#ff8974]">
        Unknown command “{word}”. Type help to see the available commands.
      </p>
    );
    setHistory((previous) => [...previous, { line, output }]);
  }

  function handleKeyDown(event) {
    if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      event.preventDefault();
      const delta = event.key === "ArrowUp" ? 1 : -1;
      const next = Math.max(-1, Math.min(historyIndex + delta, commandHistory.length - 1));
      setHistoryIndex(next);
      setInput(commandHistory[commandHistory.length - 1 - next] ?? "");
      setSuggestions("");
      return;
    }

    // Shift+Tab and Tab after a completion always move keyboard focus normally.
    if (event.key !== "Tab" || event.shiftKey || suggestions || !input || /\s/.test(input)) return;
    const prefix = input.toLowerCase();
    const matches = commandList.filter(
      ([name, details]) =>
        name.startsWith(prefix) || details.aliases?.some((alias) => alias.startsWith(prefix))
    );
    if (!matches.length || matches.some(([name]) => name === prefix)) return;

    event.preventDefault();
    if (matches.length === 1) {
      setInput(matches[0][0] + " ");
    } else {
      setSuggestions(matches.map(([name]) => name).join(" · "));
    }
  }

  return (
    <main className="min-h-dvh bg-[#141414] text-stone-100 px-4 py-5 sm:px-8 sm:py-8 [color-scheme:dark]">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-5 sm:mb-8">
          <BackButton tone="dark" label="Back to portfolio" />
          <time className="font-mono text-xs text-stone-400 text-right tabular-nums">
            {time.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}
            <span className="px-2" aria-hidden="true">·</span>
            {time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          </time>
        </div>

        <header className="mb-5 sm:mb-8">
          <h1 className="text-3xl sm:text-5xl tracking-tight font-bold">
            <Link to="/">Kratin Aggarwal<span className="text-[#ff8974]">.</span></Link>
          </h1>
          <p className="text-sm sm:text-base text-stone-400 mt-1">
            Software Developer at OpenText
          </p>
        </header>

        <section aria-label="Portfolio terminal" className="bg-[#1c1c1c] font-mono text-sm rounded-xl border border-white/15 overflow-hidden">
          <div className="flex items-center gap-2 px-4 sm:px-6 py-3 border-b border-white/10 text-stone-300">
            <FiTerminal className="text-[#ff8974]" aria-hidden="true" />
            <h2 className="text-xs">kratin@portfolio</h2>
            <span className="ml-auto text-xs text-stone-400">ENG IN</span>
          </div>
          <div
            role="log"
            aria-label="Command history"
            tabIndex={0}
            ref={logRef}
            className="relative p-4 sm:p-6 h-[clamp(14rem,calc(100dvh-26rem),36rem)] overflow-y-auto overscroll-contain text-stone-300 leading-relaxed [overflow-wrap:anywhere] space-y-5"
          >
            {commandHistory.length === 0 && (
              <p>
                Welcome to Kratin Aggarwal’s CLI portfolio. Type <b className="text-[#ff8974]">help</b> for available commands.
              </p>
            )}
            {history.map(({ line, output }, index) => (
              <div key={index}>
                <p className="mb-3 text-stone-100">
                  <span className="text-[#ff8974]" aria-hidden="true">$ </span>{line}
                </p>
                {output}
              </div>
            ))}
          </div>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              runCommand(input);
            }}
            className="flex items-center gap-3 pl-4 sm:pl-6 pr-2 py-1.5 border-t border-white/10 focus-within:border-[#ff8974]"
          >
            <span aria-hidden="true" className="text-[#ff8974]">$</span>
            <input
              ref={inputRef}
              value={input}
              onChange={(event) => {
                setInput(event.target.value);
                setSuggestions("");
              }}
              onKeyDown={handleKeyDown}
              placeholder="Enter a command"
              className="min-w-0 flex-1 py-2 bg-transparent caret-[#ff8974] text-base sm:text-sm placeholder:text-stone-400 focus-visible:outline-none!"
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck="false"
              aria-label="Terminal command input"
              aria-describedby="terminal-help"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="grid place-items-center size-11 text-[#ff8974] cursor-pointer disabled:cursor-default disabled:text-stone-500"
              aria-label="Run command"
            >
              <FiCornerDownLeft size={17} aria-hidden="true" />
            </button>
          </form>
          <p id="terminal-help" className="sr-only">
            Use the arrow keys for command history and Tab for autocomplete.
            Type help for available commands.
          </p>
          {suggestions && (
            <p role="status" className="px-4 sm:px-6 pb-3 text-xs text-[#ff8974]">{suggestions}</p>
          )}
        </section>

        <div role="group" aria-label="Run a command" className="mt-4 flex flex-wrap gap-2">
          {shortcuts.map(([cmd, label]) => (
            <button
              key={cmd}
              onClick={(event) => {
                runCommand(cmd);
                if (event.detail && window.matchMedia("(pointer: fine)").matches) {
                  inputRef.current.focus({ preventScroll: true });
                }
              }}
              className="min-h-11 px-3 sm:px-4 rounded-lg border border-white/15 text-sm text-stone-300 transition-colors hover:border-[#ff8974] hover:text-[#ff8974] cursor-pointer"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}

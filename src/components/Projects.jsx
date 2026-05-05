import { useState } from "react";
import Container from "./Container";
import prj1 from '../assets/project1b.png'
import prj1b from '../assets/project1.png'

const projects = [
  {
    name: "SPIROB",
    tagline: "Spider Robot Control System",
    description:
      "A full-stack robotic control platform for a 4-legged spider robot built on ESP32. Features a mobile-first web controller with dual joysticks, gyroscope tilt steering, voice commands, and real-time command monitoring over Bluetooth and WiFi.",
    problem:
      "Controlling custom hobby robots requires expensive proprietary remotes or complex setups. SPIROB gives any smartphone instant multi-modal control — no app install, no extra hardware needed.",
    stack: ["ESP32", "HTML/CSS/JS", "Bluetooth", "WiFi", "Web Speech API"],
    github: "https://github.com/yourname/spirob",
    images: [
      prj1,
      prj1b,
    ],
  },
  // Add more projects below ↓
  {
    name: "Project Two",
    tagline: "second project tagline",
    description: "Description",
    problem: "What problem does it solve?",
    stack: ["React", "Node.js", "MongoDB"],
    github: "https://github.com/yourname/project-two",
    images: [
      "/mnt/user-data/uploads/WhatsApp_Image_2026-04-30_at_23_19_51.jpeg",
    ],
  },
];

function GitHubIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function ChevronLeft() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 18l-6-6 6-6" />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 18l6-6-6-6" />
    </svg>
  );
}

function ProjectView({ project }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

      {/* LEFT — stacked images */}
      <div className="flex flex-col gap-3">
        {project.images.map((src, i) => (
          <div
            key={i}
            className="w-full rounded-2xl overflow-hidden border border-white/5"
            style={{ aspectRatio: i === 0 ? "16/10" : "16/9" }}
          >
            <img
              src={src}
              alt={`${project.name} image ${i + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

      {/* RIGHT — content */}
      <div className="flex flex-col gap-7 lg:pt-1">

        <div>
          <p className="text-[10px] font-bold text-[#4ade80] uppercase tracking-widest mb-2">Description</p>
          <p className="text-sm text-white/55 leading-relaxed">{project.description}</p>
        </div>

        <div>
          <p className="text-[10px] font-bold text-[#4ade80] uppercase tracking-widest mb-2">Problem it solves</p>
          <p className="text-sm text-white/55 leading-relaxed">{project.problem}</p>
        </div>

        <div>
          <p className="text-[10px] font-bold text-[#4ade80] uppercase tracking-widest mb-3">Stack</p>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <span key={s} className="text-xs px-3 py-1 rounded-full border border-white/10 text-white/45 bg-white/[0.03]">
                {s}
              </span>
            ))}
          </div>
        </div>

        <div className="pt-1 border-t border-white/5">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#4ade80] hover:text-white transition-colors duration-200 group"
          >
            <GitHubIcon />
            View on GitHub
            <svg
              className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
              width="13" height="13" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
            >
              <path d="M7 17L17 7M17 7H7M17 7v10" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [current, setCurrent] = useState(0);
  const total = projects.length;
  const canPrev = current > 0;
  const canNext = current < total - 1;

  const arrowBase = "w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-200";
  const arrowActive = "border-white/20 text-white hover:border-[#4ade80] hover:text-[#4ade80] cursor-pointer";
  const arrowDisabled = "border-white/5 text-white/15 cursor-not-allowed";

  return (
    <div className="min-h-screen bg-black text-white">

        <Container>

      <main className="font-inter">

        {/* Heading row with counter + arrows */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-5xl font-bold f">Projects</h2>
            <p className="text-white/35 text-sm mt-2">Things I've built</p>
          </div>

          <div className="flex items-center gap-3">
            {/* Counter */}
            <span className="text-sm text-white/25 tabular-nums select-none">
              {String(current + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>

            {/* Prev arrow */}
            <button
              onClick={() => canPrev && setCurrent(c => c - 1)}
              disabled={!canPrev}
              className={`${arrowBase} ${canPrev ? arrowActive : arrowDisabled}`}
              aria-label="Previous project"
            >
              <ChevronLeft />
            </button>

            {/* Next arrow */}
            <button
              onClick={() => canNext && setCurrent(c => c + 1)}
              disabled={!canNext}
              className={`${arrowBase} ${canNext ? arrowActive : arrowDisabled}`}
              aria-label="Next project"
            >
              <ChevronRight />
            </button>
          </div>
        </div>

        {/* Project header */}
        <div className="border-t border-white/5 pt-8 mb-6">
          <h3 className="text-2xl font-semibold">{projects[current].name}</h3>
          <p className="text-sm text-white/35 mt-1">{projects[current].tagline}</p>
        </div>

        {/* Dot indicators */}
        <div className="flex items-center gap-1.5 mb-8">
          {projects.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-1 rounded-full transition-all duration-300 ${
                i === current
                  ? "w-6 bg-[#4ade80]"
                  : "w-1.5 bg-white/20 hover:bg-white/40"
              }`}
              aria-label={`Go to project ${i + 1}`}
            />
          ))}
        </div>

        {/* Project content — key forces remount/reset on change */}
        <ProjectView key={current} project={projects[current]} />
      </main>
        </Container>

    </div>
  );
}
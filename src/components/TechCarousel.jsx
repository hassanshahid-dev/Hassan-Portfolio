import {
  Atom,
  Server,
  Database,
  Braces,
  Sparkles,
  Coffee,
  Code2,
  FileCode,
  Table
} from "lucide-react";

const TechCarousel = ({ className = "" }) => {
  const techStack = [
    { name: "React", icon: Atom },
    { name: "Node.js", icon: Server },
    { name: "MongoDB", icon: Database },
    { name: "Express", icon: Braces },
    { name: "Framer Motion", icon: Sparkles },
    { name: "Java", icon: Coffee },
    { name: "C++", icon: Code2 },
    { name: "Python", icon: FileCode },
    { name: "JavaScript", icon: Braces },
    { name: "MySQL", icon: Table },
  ];

  return (
    <div className={`relative w-full overflow-hidden py-6 ${className}`}>
      
      {/* LEFT FADE */}
      <div className="pointer-events-none absolute left-0 top-0 h-full w-24 z-20 bg-gradient-to-r from-black via-black/80 to-transparent" />

      {/* RIGHT FADE */}
      <div className="pointer-events-none absolute right-0 top-0 h-full w-24 z-20 bg-gradient-to-l from-black via-black/80 to-transparent" />

      {/* SCROLL TRACK */}
      <div className="flex w-max gap-6 animate-scroll">
        {[...techStack, ...techStack].map((tech, i) => {
          const Icon = tech.icon;

          return (
            <div
              key={i}
              className="flex items-center gap-3 px-6 py-3 rounded-full 
              bg-white/5 backdrop-blur-lg border border-white/10
              text-white text-sm whitespace-nowrap
              transition-all duration-300 hover:bg-white/10 hover:scale-105
              shadow-[0_0_25px_rgba(0,255,150,0.08)]"
            >
              <Icon size={18} className="opacity-80" />
              <span className="tracking-wide">{tech.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TechCarousel;
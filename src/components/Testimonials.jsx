import Container from "./Container";
import { motion } from "framer-motion";

const row1 = [
  {
    name: "Furqan Khan",
    role: "Mechatronics Engineer, Air University",
    rating: 5,
    quote: "The ESP32-based robot controller demonstrated strong integration of hardware and software. The real-time control via WiFi, Bluetooth, and voice commands was particularly impressive."
  },
  {
    name: "Project: Smart Student Dashboard",
    role: "Personal Project",
    rating: 5,
    quote: "Designed and developed a full-featured dashboard with task management, scheduling, and performance tracking. Clean UI and well-structured functionality."
  },
  {
    name: "Project: Notes App",
    role: "Personal Project",
    rating: 4,
    quote: "Built a responsive notes application with smooth UX and efficient state management. Focused on simplicity, speed, and usability."
  },
  {
    name: "Project: Resume Tailor App",
    role: "Personal Project",
    rating: 5,
    quote: "Developed a tool that customizes resumes based on job descriptions, helping users align skills with employer requirements effectively."
  }
];

const row2 = [
  {
    name: "Machine Learning Project",
    role: "Naive Bayes & Image Classification",
    rating: 5,
    quote: "Implemented classification models using Naive Bayes and image recognition techniques. Demonstrated strong understanding of ML fundamentals and data handling."
  },
  {
    name: "Robotics Instructor Feedback",
    role: "Mechatronics Engineer",
    rating: 5,
    quote: "Built a driver drowsiness detection robot under supervision. Showed solid problem-solving skills and the ability to integrate sensors, logic, and real-world application."
  },
  {
    name: "UI/UX Feedback",
    role: "Peer Review",
    rating: 4,
    quote: "Clean and modern interface design with good attention to spacing, typography, and responsiveness across devices."
  },
  {
    name: "Development Approach",
    role: "General Feedback",
    rating: 5,
    quote: "Strong focus on performance, clean code, and practical implementation. Projects reflect a good balance between design and engineering."
  }
];

const avatarColors = [
  "bg-violet-700", "bg-cyan-700", "bg-pink-700",
  "bg-amber-700", "bg-green-700", "bg-red-700",
  "bg-indigo-600", "bg-teal-700",
];

function initials(name) {
  return name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
}

function Stars({ count }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <motion.svg
          key={i}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: i * 0.05 }}
          className={`w-3 h-3 ${i < count ? "fill-yellow-400" : "fill-white/15"}`}
          viewBox="0 0 24 24"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z" />
        </motion.svg>
      ))}
    </div>
  );
}

function Card({ t, index }) {
  const color = avatarColors[index % avatarColors.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      viewport={{ once: true }}

      whileHover={{
        y: -6,
        scale: 1.03,
      }}

      className="flex-shrink-0 w-[300px] bg-[#111] border border-white/[0.07] rounded-2xl p-5 flex flex-col gap-3 transition-all duration-300"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold text-white ${color}`}>
            {initials(t.name)}
          </div>
          <span className="text-sm font-semibold text-white">{t.name}</span>
        </div>
        <Stars count={t.rating} />
      </div>

      <p className="text-[13px] text-white/55 leading-relaxed">
        {t.quote}
      </p>

      <p className="text-[11px] text-white/28 mt-auto">
        {t.role}
      </p>
    </motion.div>
  );
}

function MarqueeRow({ items, reverse = false }) {
  const doubled = [...items, ...items];

  const animation = reverse
    ? "animate-[scrollLeft_40s_linear_infinite]"
    : "animate-[scrollRight_40s_linear_infinite]";

  return (
    <div className="relative overflow-hidden w-full group">
      {/* Edge fade */}
      <div className="absolute left-0 top-0 bottom-0 w-40 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-40 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

      <div className={`flex gap-4 w-max ${animation} group-hover:[animation-play-state:paused]`}>
        {doubled.map((t, i) => (
          <Card key={i} t={t} index={i} />
        ))}
      </div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="bg-black py-16 overflow-hidden">
      <Container>

        {/* 🔥 Heading animation */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-[38px] font-bold text-white px-12 mb-10"
        >
          Testimonials
        </motion.h2>

        {/* 🔥 Rows fade in */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-col gap-4"
        >
          <MarqueeRow items={row1} reverse={false} />
          <MarqueeRow items={row2} reverse={true} />
        </motion.div>

      </Container>
    </section>
  );
}


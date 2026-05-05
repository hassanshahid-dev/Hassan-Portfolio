import Container from "./Container";
import { Search, Layout, Code2, Rocket } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const steps = [
  {
    title: "Requirement Gathering",
    desc: "We start by understanding your goals, target audience, and business needs to define a clear project direction.",
    icon: Search,
  },
  {
    title: "Low-Fidelity Prototype",
    desc: "I create a simple prototype or wireframe to visualize structure and flow before moving into development.",
    icon: Layout,
  },
  {
    title: "Build & Iterate",
    desc: "The system is developed using a scalable approach, followed by testing, feedback, and necessary improvements.",
    icon: Code2,
  },
  {
    title: "Deploy & Deliver",
    desc: "After final refinements, the product is deployed and delivered, ready for real-world use and growth.",
    icon: Rocket,
  },
];

const Card = ({ index, scrollYProgress, isMobile }) => {
  const x = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    ["-120%", "0%", "120%"]
  );

  const Icon = steps[index].icon;

  return (
    <motion.div
      initial={isMobile ? { opacity: 0, y: 50 } : false}
      whileInView={isMobile ? { opacity: 1, y: 0 } : {}}
      transition={
        isMobile
          ? { duration: 0.6, delay: index * 0.15 }
          : {}
      }
      viewport={isMobile ? { once: true, margin: "-50px" } : {}}
      style={!isMobile ? { x } : {}}
      className="w-full max-w-xl mx-auto rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8 hover:bg-white/10 transition"
    >
      {/* Icon */}
      <div className="mb-6">
        <div className="w-12 h-12 flex items-center justify-center rounded-xl border border-white/10 bg-white/5">
          <Icon className="text-gray-300" size={22} />
        </div>
      </div>

      {/* Title */}
      <h2 className="text-lg sm:text-xl font-semibold mb-4">
        {steps[index].title}
      </h2>

      {/* Description */}
      <p className="text-gray-400 text-sm">
        {steps[index].desc}
      </p>

      {/* Divider */}
      <div className="my-6 sm:my-8 h-px bg-white/10"></div>

      {/* Step */}
      <span className="px-4 sm:px-5 py-2 rounded-full border border-white/10 text-xs sm:text-sm">
        Step {index + 1}
      </span>
    </motion.div>
  );
};

const Roadmap = () => {
  const ref = useRef();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <div ref={ref} className="bg-black">
      <Container>
        <div className="text-white py-20 sm:py-24 lg:py-32">

          {/* Heading */}
          <div className="mb-12 sm:mb-16 lg:mb-20">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold mb-4">
              Process is Everything
            </h1>
            <p className="text-gray-400 text-sm sm:text-base">
              I am with you in every step
            </p>
          </div>

          {/* Layout */}
          <div
            className={`
              ${isMobile ? "flex flex-col gap-6" : "flex gap-9"}
            `}
          >
            {steps.map((_, index) => (
              <Card
                key={index}
                index={index}
                scrollYProgress={scrollYProgress}
                isMobile={isMobile}
              />
            ))}
          </div>

        </div>
      </Container>
    </div>
  );
};

export default Roadmap;
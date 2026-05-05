import personalImg from "../assets/personal-img.png"; 
import Container from "./Container";
import { motion } from "framer-motion";

const About = () => {

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" }
    }
  };

  const stagger = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <section className="relative w-full py-20 bg-black text-white overflow-hidden">
      <Container>

        <div className="relative z-10 max-w-6xl mx-auto px-6">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* LEFT SIDE */}
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="relative flex flex-col items-start gap-6"
            >

              {/* 🔵 GLOW */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
                className="
                  absolute
                  top-[60%] left-[40%]
                  -translate-x-1/2 -translate-y-1/2
                  w-[500px] h-[500px]
                  bg-[radial-gradient(circle,rgba(59,130,246,0.25)_0%,transparent_75%)]
                  pointer-events-none
                  z-0
                "
              />

              <motion.p variants={fadeUp} className="text-sm text-gray-400">
                Hello, I am
              </motion.p>

              <motion.h2
                variants={fadeUp}
                className="text-4xl lg:text-5xl font-semibold leading-tight"
              >
                Hassan Shahid
              </motion.h2>

              {/* IMAGE */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true }}
                className="relative z-10 w-[380px] rounded-xl overflow-hidden"
              >
                <img
                  src={personalImg}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </motion.div>

            </motion.div>

            {/* RIGHT SIDE */}
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="flex flex-col gap-8"
            >

              {/* ABOUT */}
              <motion.div variants={fadeUp}>
                <h3 className="text-xl font-semibold mb-3">About Me</h3>
                <p className="text-gray-400 leading-relaxed">
                  I’m a Full Stack MERN developer focused on building modern, scalable web applications.
                   I combine clean, user-focused interfaces with efficient backend systems to create reliable 
                   and high-performing products. I also have a foundation in machine learning, which helps me
                    approach problems with a data-driven mindset
                </p>
              </motion.div>

              {/* EDUCATION */}
              <motion.div variants={fadeUp}>
                <h3 className="text-xl font-semibold mb-3">Education</h3>
                <p className="text-gray-400">
                  BS Software Engineering <br />
                  (Current Student)
                </p>
              </motion.div>

              {/* SKILLS */}
              <motion.div variants={fadeUp}>
                <h3 className="text-xl font-semibold mb-3">Skills</h3>

                <div className="flex flex-wrap gap-3">
  {[
    "JavaScript",
    "Java",
    "MySQL",
    "C++",
    "ML algorithms",
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "REST APIs",
    "HTML",
    "CSS",
    "Git",
    "GitHub"
  ].map((skill, i) => (
    <motion.span
      key={i}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: i * 0.05 }}
      viewport={{ once: true }}
      className="px-4 py-2 text-sm bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition"
    >
      {skill}
    </motion.span>
  ))}
</div>
              </motion.div>

              {/* EXPERIENCE */}
              <motion.div variants={fadeUp}>
                <h3 className="text-xl font-semibold mb-3">Experience</h3>

                <ul className="text-gray-400 space-y-2 text-sm">
                  <li>• Built multiple full-stack MERN applications</li>
                  <li>• Developed Machine learning Classification Models</li>
                  <li>• Designed responsive modern UI systems</li>
                </ul>
              </motion.div>

            </motion.div>

          </div>

        </div>
      </Container>
    </section>
  );
};

export default About;
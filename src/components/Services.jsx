import Container from "./Container";
import { motion } from "framer-motion";

const Services = () => {

  const services = [
    {
      title: "Website & Landing Pages",
      subtitle: "Turn your website into a 24/7 conversion engine",
      desc: "I design and develop modern, responsive websites that focus on performance and user experience. Built to convert visitors into leads with clean UI, fast load times, and optimized structure."
    },
    {
      title: "Scalable Full Stack Applications",
      subtitle: "Robust systems built for growth",
      desc: "I build full stack applications using the MERN stack with clean architecture, secure APIs, and efficient database design. From dashboards to custom systems, everything is built to scale and perform reliably."
    },
    {
      title: "Machine Learning Integration",
      subtitle: "Smart features powered by data",
      desc: "I integrate basic machine learning models such as classification systems into web applications to add intelligent features like predictions, filtering, and decision support."
    }
  ];

  return (
    <Container>
      <div className="py-16 sm:py-20 lg:py-24">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mb-10 lg:mb-14"
        >
          Services
        </motion.div>

        <div className="text-white flex flex-col font-inter items-center w-full">

          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="
                flex flex-col lg:flex-row
                items-start
                gap-6 sm:gap-10
                py-10 sm:py-14 lg:py-20
                border-t border-white/10
                w-full
              "
            >

              {/* LEFT TITLE */}
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.2 }}
                viewport={{ once: true }}
                className="
                  text-lg sm:text-xl
                  w-full lg:w-[30%]
                  shrink-0
                  leading-snug
                "
              >
                {service.title}
              </motion.div>

              {/* RIGHT CONTENT */}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.2 + 0.1 }}
                viewport={{ once: true }}
                className="
                  text-sm flex flex-col gap-2.5
                  w-full lg:w-[70%]
                "
              >

                <div className="text-sm sm:text-base">
                  {service.subtitle}
                </div>

                <p className="text-[rgb(var(--color-p-text))] text-sm sm:text-base">
                  {service.desc}
                </p>

              </motion.div>

            </motion.div>
          ))}

        </div>
      </div>
    </Container>
  );
};

export default Services;
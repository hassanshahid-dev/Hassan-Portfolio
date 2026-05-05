import { motion } from "framer-motion";

const Footer = () => {
  const socials = [
    {
      name: "Instagram",
      link: "https://www.instagram.com/hassanshahid__/",
    },
    {
      name: "Linkedin",
      link: "https://www.linkedin.com/in/hassan-shahid-dev/",
    },
    {
      name: "Github",
      link: "https://github.com/hassanshahid-dev",
    },
    {
      name: "Mail",
      link: "mailto:chhassanshahid05@gmail.com",
    },
  ];

  return (
    <footer className="relative w-full py-16 sm:py-20 bg-black text-white overflow-hidden max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8">

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.2,
            },
          },
        }}
        className="flex flex-col justify-center items-center border-t border-white/10 pt-12 sm:pt-16 lg:pt-20"
      >

        {/* 🔥 TOP ROW */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 40 },
            visible: { opacity: 1, y: 0 },
          }}
          className="flex flex-col lg:flex-row gap-10 lg:gap-0 justify-between w-full"
        >

          {/* LEFT - SOCIALS */}
          <div className="font-switzer text-center lg:text-left">
            <p className="text-sm text-gray-400 font-medium">Social</p>

            <div className="text-md text-white mt-2 font-light space-y-1">
              {socials.map((item, i) => (
                <motion.a
                  key={i}
                  href={item.link}
                  target={item.link.startsWith("http") ? "_blank" : "_self"}
                  rel="noopener noreferrer"
                  whileHover={{ x: 6 }}
                  className="block cursor-pointer transition-all hover:text-[rgb(var(--color-primary))]"
                >
                  {item.name}
                </motion.a>
              ))}
            </div>
          </div>

          {/* RIGHT - CTA */}
          <div className="text-white font-inter flex flex-col gap-4 items-center lg:items-start w-full lg:w-auto">
            <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-center lg:text-left">
              Be quick! Spots running out
            </p>

            <motion.a
              href="#contact" // or Calendly / form link
              whileHover={{ scale: 1.05 }}
              className="w-fit text-sm sm:text-md border-b border-white cursor-pointer hover:text-[rgb(var(--color-primary))]"
            >
              Got an Idea?
            </motion.a>
          </div>
        </motion.div>

        {/* 🔥 BIG NAME */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 80 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.8 }}
          className="w-full flex justify-center my-10 sm:my-14 lg:my-16 overflow-hidden"
        >
          <motion.p
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6 }}
            className="font-inter font-semibold tracking-[-0.05em] sm:tracking-[-0.06em] lg:tracking-[-0.08em] text-[4rem] sm:text-[6rem] md:text-[8rem] lg:text-[12rem] xl:text-[15rem] text-center leading-none"
          >
            Hassan
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-[rgb(var(--color-primary))]"
            >
              .
            </motion.span>
          </motion.p>
        </motion.div>

        {/* 🔥 BOTTOM ROW */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0 },
          }}
          className="flex flex-col sm:flex-row gap-4 sm:gap-0 justify-between items-center w-full text-sm text-gray-400"
        >
          <p>&copy; 2026 - All Rights Reserved</p>

          <a
            href="/"
            className="hover:text-white transition"
          >
            Made by Hassan Shahid
          </a>
        </motion.div>

      </motion.div>
    </footer>
  );
};

export default Footer;
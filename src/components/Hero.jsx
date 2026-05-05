import bgVideo from "../assets/hero-bg.mp4";
import myImg from "../assets/hero-img.png";
import { useEffect, useRef } from "react";
import Availability from "./Availability";
import Container from "./Container";
import TechCarousel from "./TechCarousel";
import { motion } from "framer-motion";

const Hero = () => {

  const handleScrollToContact = () => {
  const section = document.getElementById("contact");
  if (section) {
    section.scrollIntoView({ behavior: "smooth" });
  }
};

const handleLinkedIn = () => {
  window.open("https://www.linkedin.com/in/hassan-shahid-dev", "_blank");
};
  const videoRef = useRef(null);

  useEffect(() => {
  const video = videoRef.current;

  if (video) {
    video.playbackRate = 0.7;

    const tryPlay = () => {
      const promise = video.play();
      if (promise !== undefined) {
        promise.catch(() => {
          // retry after slight delay
          setTimeout(() => video.play(), 500);
        });
      }
    };

    tryPlay();

    // Safari sometimes needs interaction
    document.addEventListener("touchstart", tryPlay, { once: true });
  }
}, []);

  // Animation variants
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const stagger = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  return (
    <section className="relative min-h-screen w-full overflow-hidden">

      {/* Background Video */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        poster="/fallback.jpg"
        controls={false}
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={bgVideo} type="video/mp4" />
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/90"></div>

      <Container>
        <div className="
        relative z-10 flex flex-col [@media(min-width:1440px)]:flex-row 
        items-center justify-between gap-10 min-h-screen
        pt-28 sm:pt-32 2xl:pt-0
        pb-20
      ">

          {/* LEFT CONTENT */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="
              w-full lg:w-[60%]
              text-white
              font-[var(--inter)]
              flex flex-col
              justify-center
              items-center [@media(min-width:1440px)]:items-start
              text-center [@media(min-width:1440px)]:text-left
              gap-8
            "
          >

            <motion.h1
              variants={fadeUp}
              className="
                text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[70px]
                font-semibold leading-tight
              "
            >
              I am a Full Stack{" "}
              <span className="text-[rgb(var(--color-primary))]">MERN</span> developer.
            </motion.h1>

            <motion.div
              variants={fadeUp}
              className="flex flex-col gap-4 items-center [@media(min-width:1440px)]:items-start"
            >
              <p className="text-sm sm:text-base md:text-lg text-[rgb(var(--color-p-text))] max-w-xl">
                I design and build Scalable systems and save your time with automations.
              </p>

              {/* Buttons */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-4">
  
  {/* PRIMARY BUTTON */}
  <button
    onClick={handleScrollToContact}
    className="
      relative overflow-hidden
      text-black bg-[rgb(var(--color-primary))]
      rounded-full px-6 py-3 font-medium
      transition-all duration-300 ease-out
      hover:-translate-y-1 hover:scale-105
      hover:shadow-[0_10px_30px_rgba(0,255,150,0.3)]
      active:scale-95
    "
  >
    <span className="relative z-10">Start your Project</span>

    {/* glow layer */}
    <span className="
      absolute inset-0 opacity-0 hover:opacity-100
      transition duration-300
      bg-white/20 blur-xl
    "></span>
  </button>

  {/* SECONDARY BUTTON */}
  <button
    onClick={handleLinkedIn}
    className="
      relative overflow-hidden
      text-white bg-[rgb(67,67,73)]
      rounded-full px-6 py-3 font-medium
      transition-all duration-300 ease-out
      hover:-translate-y-1 hover:scale-105
      hover:bg-[rgb(90,90,100)]
      hover:shadow-[0_10px_25px_rgba(255,255,255,0.15)]
      active:scale-95
    "
  >
    <span className="relative z-10">View LinkedIn</span>
  </button>

</div>
            </motion.div>

            {/* Tech Stack */}
            <motion.div
              variants={fadeUp}
              className="mt-6 flex flex-col gap-3 w-full items-center [@media(min-width:1440px)]:items-start"
            >
              <p className="text-sm sm:text-base text-[rgb(var(--color-p-text))]">
                Tools and Technologies
              </p>
              <TechCarousel className="w-full max-w-[600px]" />
            </motion.div>
          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
            className="w-full lg:w-[40%] flex justify-center"
          >
            <img
              src={myImg}
              alt="Code Image"
              className="w-[70%] sm:w-[60%] md:w-[50%] lg:w-full max-w-[400px] rounded-xl"
              loading="lazy"
            />
          </motion.div>
        </div>

        {/* Availability */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20"
        >
          <Availability isAvailable={true} />
        </motion.div>
      </Container>
    </section>
  );
};

export default Hero;
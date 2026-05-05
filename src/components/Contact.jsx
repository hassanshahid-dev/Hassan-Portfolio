import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import Container from "./Container";
import { motion } from "framer-motion";

export default function Contact() {
  const form = useRef();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess("");

    emailjs
      .sendForm(
        "service_tmbyfhy",
        "template_hj7by1n",
        form.current,
        "-w18zl33fF_npaoFN"
      )
      .then(
        () => {
          setLoading(false);
          setSuccess("Message sent successfully!");
          form.current.reset();
        },
        () => {
          setLoading(false);
          setSuccess("Failed to send message.");
        }
      );
  };

  return (
    <div className="bg-black text-white py-16 sm:py-20 lg:py-24">
      <Container>

        {/* 🔥 Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl lg:text-5xl font-semibold mb-10 lg:mb-14"
        >
          Contact Me
        </motion.h2>

        <div className="flex flex-col lg:flex-row gap-10 lg:gap-20 items-center lg:items-start">

          {/* 🔥 FORM */}
          <motion.form
            ref={form}
            onSubmit={sendEmail}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.15,
                },
              },
            }}
            className="space-y-6 w-full max-w-xl"
          >

            {/* Input */}
            <motion.input
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 },
              }}
              type="text"
              name="user_name"
              placeholder="Your Name"
              required
              className="w-full p-3 rounded-lg bg-white/5 border border-white/10 focus:outline-none"
            />

            <motion.input
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 },
              }}
              type="email"
              name="user_email"
              placeholder="Your Email"
              required
              className="w-full p-3 rounded-lg bg-white/5 border border-white/10 focus:outline-none"
            />

            <motion.textarea
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 },
              }}
              name="message"
              placeholder="Decsribe Your Project Idea"
              rows="5"
              required
              className="w-full p-3 rounded-lg bg-white/5 border border-white/10 focus:outline-none"
            />

            {/* 🔥 Button */}
            <motion.button
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 },
              }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-[rgb(var(--color-primary))] text-black rounded-lg font-semibold transition-all"
            >
              {loading ? "Sending..." : "Send Message"}
            </motion.button>

            {/* 🔥 Success Message */}
            {success && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center text-sm text-green-400"
              >
                {success}
              </motion.p>
            )}
          </motion.form>

          {/* 🔥 RIGHT TEXT */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="w-full flex justify-center lg:justify-end"
          >
            <p
              className="
                font-inter font-semibold
                tracking-[-0.05em] sm:tracking-[-0.06em] lg:tracking-[-0.08em]
                text-3xl sm:text-5xl md:text-6xl lg:text-[6rem]
                text-center lg:text-left
                max-w-[600px]
              "
            >
              Lets Build Your idea
              <span className="text-[rgb(var(--color-primary))]">.</span>
            </p>
          </motion.div>

        </div>

      </Container>
    </div>
  );
}
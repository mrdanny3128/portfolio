import { motion } from "framer-motion";

function About() {
  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <h2>About Me</h2>
      <p>
        I am a Computer Science graduate passionate about building scalable Software, Web Applications and applying Machine Learning to real-world problems.
      </p>
    </motion.section>
  );
}

export default About;

import { motion } from "framer-motion";

function Projects() {
  const projectList = [
    {
      title: "Inventory Management System",
      description: "A Java-based system for managing stock and sales.",
    },

    {
      title: "Player Vault",
      description: "A C# based system for managing a team with Player Details.",
    },

    {
      title: "Administration & Finance Management System",
      description: "A system based on .net for managing any health care institution.",
    },
    
    {
      title: "Football Formation Analysis",
      description: "Machine learning project analyzing football tactics.",
    },
  ];

  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <h2>Projects</h2>

      <div className="project-container">
        {projectList.map((project, index) => (
          <motion.div
            key={index}
            className="project-card"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}

export default Projects;

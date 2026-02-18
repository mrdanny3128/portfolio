import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";

function Projects() {
  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "40px" }}>
        Projects
      </h2>

      <div className="project-container">

        {/* Project 1 */}
        <div className="project-card">
          <h3>Inventory Management System</h3>
          <p>
            A Java-based system for managing stock and sales.
          </p>

          <div className="project-icon">
            <a
              href="https://github.com/mrdanny3128"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub size={24} />
            </a>
          </div>
        </div>

        {/* Project 2 */}
        <div className="project-card">
          <h3>Player Vault</h3>
          <p>
            A C# based system for managing team player details.
          </p>

          <div className="project-icon">
            <a
              href="https://github.com/mrdanny3128/PlayerVault"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub size={24} />
            </a>
          </div>
        </div>

        {/* Project 3 */}
        <div className="project-card">
          <h3>Administration & Finance Management System</h3>
          <p>
            A .NET based system for healthcare institutions.
          </p>

          <div className="project-icon">
            <a
              href="https://github.com/mrdanny3128/Mental-Health-Care--Administrative-Financial-Management-System"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub size={24} />
            </a>
          </div>
        </div>

        {/* Project 4 */}
        <div className="project-card">
          <h3>Football Formation Analysis</h3>
          <p>
            Machine learning project analyzing football tactics.
          </p>

          <div className="project-icon">
            <a
              href="https://github.com/mrdanny3128/football-analysis"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub size={24} />
            </a>
          </div>
        </div>

      </div>
    </motion.section>
  );
}

export default Projects;

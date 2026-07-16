import "./Projects.css";

const projects = [
  
  {
    title: "LingoNest",
    description:
      "A German learning platform with vocabulary, grammar, quizzes, flashcards and progress tracking for A1 learners.",
    tech: ["React", "Django", "Python", "MySQL"],
    featured: true,
  },
  {
    title: "Smart Finance Management",
    description:
      "A finance management application to track income, expenses, EMI, savings and monthly financial reports.",
    tech: ["React", "Django", "Python", "MySQL"],
    featured: false,
  },
  
  
  {
    title: "Student Management System",
    description:
      "A CRUD-based application to manage student records, courses and academic information.",
    tech: ["Python", "Django", "MySQL"],
    featured: false,
  },
];

function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="container">

        <div className="section-heading">
          <h2>Featured Projects</h2>
          <p>Projects that showcase my technical skills and development experience.</p>
        </div>

        <div className="projects-grid">

          {projects.map((project, index) => (

            <div
              className={`project-card ${project.featured ? "featured" : ""}`}
              key={index}
            >

              {project.featured && (
                <span className="badge">Featured</span>
              )}

              <div className="project-image">
                🚀
              </div>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="tech-stack">

                {project.tech.map((tech, i) => (
                  <span key={i}>{tech}</span>
                ))}

              </div>

              <div className="project-buttons">

                <button>GitHub</button>

                <button>Live Demo</button>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;
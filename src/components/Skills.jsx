import "./Skills.css";

const skillCategories = [
  {
    title: "Frontend",
    skills: ["React.js", 
      "JavaScript", 
      "HTML5", 
      "CSS3", 
      "Bootstrap"],
  },
  {
    title: "Backend",
    skills: ["Python", 
      "Django", 
      "Django REST Framework",
      "REST API"],
  },
  {
    title: "Database",
    skills: ["MySQL",
      "PostgreSQL",
      "SQLite"],
  },
  {
    title: "Testing",
    skills: [
      "Manual Testing",
      "Automation Testing",
      "Selenium",
      "JIRA",
      "SDLC",
      "STLC",
      "Agile",
    ],
  },
  {
    title: "Tools",
    skills: ["Git", 
      "GitHub", 
      "VS Code", 
      "Postman",
      "Linux"],
  },
];

function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="container">

        <div className="section-heading">
          <h2>Technical Skills</h2>
          <p>Technologies and tools I use to build modern web applications.</p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div className="skill-card" key={index}>
              <h3>{category.title}</h3>

              <div className="skill-list">
                {category.skills.map((skill, i) => (
                  <span key={i}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;
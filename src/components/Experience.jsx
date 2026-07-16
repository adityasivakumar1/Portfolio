import "./Experience.css";

function Experience() {
  return (
    <section className="experience" id="experience">
      <div className="container">

        <div className="section-heading">
          <h2>Professional Experience</h2>
          <p>
            My journey in Quality Assurance and Software Development.
          </p>
        </div>

        <div className="timeline">

          <div className="timeline-item">

            <div className="timeline-content">

              <span className="timeline-date">
                March 2021 – July 2025
              </span>

              <h3>QA / Automation Test Engineer</h3>

              <h4>Tata Consultancy Services (TCS)</h4>

              <p>
                Worked on enterprise software applications, ensuring high
                quality through Manual Testing and Automation Testing.
                Collaborated with Agile teams, created automation test
                scripts, executed regression testing and contributed to
                reliable software delivery.
              </p>

              <div className="experience-tags">

                <span>Automation Testing</span>
                <span>Manual Testing</span>
                <span>Selenium</span>
                <span>Agile</span>
                <span>JIRA</span>
                <span>SDLC</span>
                <span>STLC</span>
                <span>SQL</span>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Experience;
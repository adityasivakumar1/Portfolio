import "./About.css";

function About() {
  return (
    <section className="about" id="about">
      <div className="container">

        <div className="section-heading">
          <h2>About Me</h2>
          <p>
            Passionate Python Full Stack Developer with 4+ years of IT experience.
          </p>
        </div>

        <div className="about-container">

          {/* Left Section */}

          <div className="about-left">

            <h3>
              Building Modern Software Solutions with Passion.
            </h3>

            <p>
              I am <strong>Aditya S</strong>, a Python Full Stack Developer
              with over <strong>4 years of IT experience</strong> in Quality
              Assurance, Automation Testing and modern Web Development.
              My professional experience at
              <strong> Tata Consultancy Services (TCS)</strong> has helped me
              build reliable, scalable and high-quality software solutions.
            </p>

            <p>
              I hold a Bachelor of Engineering in
              <strong> Electronics & Communication Engineering</strong>
              from Vinayaka Missions Research Foundation, Chennai.
              I specialize in building responsive web applications using
              <strong> Python, Django, Django REST Framework, React,
              JavaScript, HTML, CSS, MySQL and PostgreSQL.</strong>
            </p>

            <p>
              My background in Software Testing has strengthened my
              analytical thinking, debugging skills and attention to
              quality. Today, I apply these strengths while developing
              modern, scalable and user-friendly Full Stack applications.
            </p>

            <p>
              Currently, I am focused on improving my Python Full Stack
              Development skills by building real-world projects. I am
              open to Software Developer opportunities in Germany where
              I can contribute, continuously learn new technologies and
              grow as a professional Software Engineer.
            </p>

          </div>

          {/* Right Section */}

          <div className="about-right">

            <div className="info-card">
              <h4>Experience</h4>
              <span>4+ Years</span>
            </div>

            <div className="info-card">
              <h4>Company</h4>
              <span>Tata Consultancy Services (TCS)</span>
            </div>

            <div className="info-card">
              <h4>Education</h4>
              <span>BE - Electronics & Communication Engineering</span>
            </div>

            <div className="info-card">
              <h4>Current Focus</h4>
              <span>Python Full Stack Development</span>
            </div>

            <div className="info-card">
              <h4>Location</h4>
              <span>Kayamkulam, Kerala, India</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;
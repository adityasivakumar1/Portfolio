import "./Hero.css";
import { TypeAnimation } from "react-type-animation";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-container">

        {/* Left */}

        <div className="hero-content">

          <p className="hero-tag">
            👋 Hello, I'm
          </p>

          <h1>
            Aditya <span>S</span>
          </h1>

          <h2>
            <TypeAnimation
              sequence={[
                "Python Full Stack Developer",
                2000,
                "Ex-TCS QA Automation Engineer",
                2000,
                "React Developer",
                2000,
                "Django Developer",
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </h2>

          <p className="hero-description">
            Python Full Stack Developer with 4+ years of IT experience
            in QA Automation at Tata Consultancy Services (TCS).
            Passionate about building scalable web applications
            using Python, Django, React and MySQL.
          </p>

          <div className="hero-buttons">

  <a href="#projects" className="btn">
    View Projects
  </a>

  <a
    href="/Aditya_Sivakumar_Resume.pdf"
    target="_blank"
    rel="noopener noreferrer"
    className="btn"
  >
    Download Resume
  </a>

  <a href="#contact" className="btn secondary-btn">
    Contact Me
  </a>

</div>
          <div className="hero-stats">

            <div className="stat">
              <h3>4+</h3>
              <p>Years Experience</p>
            </div>

            <div className="stat">
              <h3>6+</h3>
              <p>Projects</p>
            </div>

            <div className="stat">
              <h3>Python</h3>
              <p>Full Stack</p>
            </div>

          </div>

        </div>

        {/* Right */}

        <div className="hero-image">

          <div className="profile-card">

            <div className="profile-circle">
              AS
            </div>

            <h3>Aditya S</h3>

            <p>Python Full Stack Developer</p>

            <div className="profile-info">

              <div>
                <h4>4+</h4>
                <span>Years IT Experience</span>
              </div>

              <div>
                <h4>6+</h4>
                <span>Projects</span>
              </div>

              <div>
                <h4>React</h4>
                <span>Python | Django</span>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;
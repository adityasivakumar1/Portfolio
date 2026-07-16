import "./Contact.css";

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="container">

        <div className="section-heading">
          <h2>Get In Touch</h2>
          <p>
            Let's connect and build something amazing together.
          </p>
        </div>

        <div className="contact-container">

          <div className="contact-info">

            <div className="contact-card">
              <h3>📧 Email</h3>
              <p>adityasivakumar97@gmail.com</p>
            </div>

            <div className="contact-card">
              <h3>📱 Phone</h3>
              <p>+91 9037425448</p>
            </div>

            <div className="contact-card">
              <h3>📍 Location</h3>
              <p>Kayamkulam, Kerala, India</p>
            </div>

            <div className="social-links">

              <a
                href="https://github.com/adityasivakumar1"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/aditya-s-20a650279"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>

            </div>

          </div>

          <form className="contact-form">

            <input
              type="text"
              placeholder="Your Name"
            />

            <input
              type="email"
              placeholder="Your Email"
            />

            <textarea
              rows="6"
              placeholder="Write your message..."
            ></textarea>

            <button type="submit">
              Send Message
            </button>

          </form>

        </div>

      </div>
    </section>
  );
}

export default Contact;
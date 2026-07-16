import "./Footer.css";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaHeart,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <div className="container">

        <h2>Aditya S</h2>

        <p className="footer-title">
          Python Full Stack Developer
        </p>

        <div className="footer-icons">

          <a href="#">
            <FaGithub />
          </a>

          <a href="#">
            <FaLinkedin />
          </a>

          <a href="mailto:adityasivakumar1@gmail.com">
            <FaEnvelope />
          </a>

        </div>

        <p className="copyright">
          © 2026 Aditya S. All Rights Reserved.
        </p>

        <p className="made">
          Made with <FaHeart className="heart"/> using React
        </p>

      </div>

    </footer>
  );
}

export default Footer;
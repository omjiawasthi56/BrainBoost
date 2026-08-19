import "../Component/Footer.css";
import { FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { Link } from "react-router-dom";


export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-top">

        <div className="footer-brand">
          <h2>BrainBoost</h2>

          <p>
            AI-powered study tools to help you
            learn faster, remember better, and
            score higher.
          </p>

          <div className="social-icons">
            <a  href="https://github.com/omjiawasthi56" target="_blank" >
              <FaGithub />
            </a>

            <a href="https://www.linkedin.com/in/omjiawasthi/ " target="_blank">
              <FaLinkedinIn />
            </a>
            <a href="https://www.instagram.com/omji_awasthi11/" target="_blank">
              <FaInstagram />
            </a>
          </div>
        </div>

        {/* Product */}

        <div className="footer-links">
          <h3>PRODUCT</h3>

          <a href="#features">Features</a>
         <Link to={"/aiCoach"}>AI Coach</Link>
         <Link to={"/MyNotes"}>Notes</Link>
         <Link to={"/interview"}>Interview</Link>
        </div>

        {/* Company */}

        <div className="footer-links">
          <h3>COMPANY</h3>

          <a href="omjiawasthi56.github.io/portfolio" target="_blank">About</a>
         
          <a href="https://api.whatsapp.com/send/?phone=916386201484&text=Hello++this++is++omji++awasthi++Welcome&type=phone_number&app_absent=0" target="_blank">Contact</a>
        </div>

        {/* Legal */}

        <div className="footer-links">
          <h3>LEGAL</h3>

          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Cookie Policy</a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 BrainBoost. All rights reserved.</p>

        <p>Made by Omji Awasthi for students</p>
      </div>

    </footer>
  );
}
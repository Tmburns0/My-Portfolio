import React from "react";
import { Link } from "react-router-dom";
import "../Styling/Navbar.css";
import githubIcon from "../assets/github-icon.png"; // Import GitHub Icon
import linkedinIcon from "../assets/linkedin-icon.jpg"; // Import LinkedIn Icon

const Navbar = () => {
  return (
    <nav className="navbar">
      <ul className="nav-links">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/about">About</Link>
        </li>
        <li>
          <Link to="/projects">Projects</Link>
        </li>
        <li>
          <Link to="/contact">Contact</Link>
        </li>
      </ul>

      <ul className="social-icons">
        {/* GitHub Icon */}
        <li>
          <a href="https://github.com/Tmburns0" target="_blank" rel="noreferrer">
            <img src={githubIcon} alt="GitHub Profile" className="social-icon" />
          </a>
        </li>

        {/* LinkedIn Icon */}
        <li>
          <a href="https://www.linkedin.com/in/tandreaburns/" target="_blank" rel="noreferrer">
            <img src={linkedinIcon} alt="LinkedIn Profile" className="social-icon" />
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;

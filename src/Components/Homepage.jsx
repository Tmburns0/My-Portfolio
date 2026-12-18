import React from "react";
import { motion as Motion } from "framer-motion";
import { Link } from "react-router-dom";
import "../Styling/Homepage.css";
import avatarOne from "../assets/Headshots.jpg";
import fireworks from "../assets/Fireworks-three.jpg";
import ResumePDF from "../assets/Tandrea-Burns-Resume.pdf"; 

const Homepage = () => {
  return (
    <Motion.div
      className="homepage"
      id="home"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.6 }}
    >
      {/* Left Section with Avatar */}
      <div className="left-section">
        <img src={avatarOne} alt="Avatar" className="avatar-image" />
      </div>

      {/* Middle Section (Main Content) */}
      <div className="middle-section">
        <h1>Turning Vision Into Reality With Code And Design</h1>
        <p>
        As an emerging IT Professional, I am passionate about leveraging technology to solve problems and create innovative solutions. I’m actively developing my skills in web development and enterprise platforms, including HTML, CSS, JavaScript, Node.js, Express, MongoDB, React, and ServiceNow. Drawing on my analytical and problem-solving strengths from my finance background, I aim to build efficient, user-centered applications and streamline business processes. Explore my latest projects and technical journey.
        </p>
        <div className="buttons">
          {/*  Directly Link to Resume PDF */}
          <a href={ResumePDF} download="TandreaB-Resume.pdf" className="download-button">
            <button className="resume">Resume</button>
          </a>

          {/* Contact Button (Navigates to Contact Page) */}
          <Link to="/contact" aria-label="Go to Contact Page">
            <button className="contact">Contact</button>
          </Link>
        </div>
      </div>

      {/* Right Section (Fireworks at Bottom Right) */}
      <div className="right-section">
        <div className="fireworks-container">
          <img src={fireworks} alt="Fireworks" className="fireworks-image" />
        </div>
      </div>

      {/* Fixed Hire Me Button (Now Links to Contact Page) */}
      <div className="hire-me-fixed">
        <Link to="/contact" aria-label="Hire Me - Go to Contact Page">
          <button className="hire-me-button">Hire Me</button>
        </Link>
      </div>
    </Motion.div>
  );
};

export default Homepage;

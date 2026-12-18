import React from 'react';
import { motion as Motion } from 'framer-motion';
import '../Styling/About.css';
import ProfessionalPic from "../assets/professional-pic.jpg";

const About = () => {
  return (
    <Motion.div
      className="about-me"
      id="about"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.6 }}
    >
      {/* Left Column: Biography */}
      <div className="biography">
        <h2>About Me:</h2>
        <p>
        I'm Tandrea, an IT Professional at Nissan Motor Acceptance Corporation, specializing in financial recovery initiatives, dealership collaboration, and revenue protection. I bring experience in ensuring accuracy, compliance, and operational efficiency while solving complex business challenges. Located in Dallas, TX, and willing to relocate to Chicago, IL.
        </p>
        <p>
        At NMAC, I manage financial recovery efforts, reclaiming revenue through technical chargebacks, dealership collaboration, and accurate refund estimations while improving operational efficiency and compliance.
        </p>
        <p>
        I am expanding my technical expertise through software development and recently graduated from the RiseUp with ServiceNow AI Foundations and Advanced AI Foundations training programs. I am building skills in ServiceNow platform administration, IT Service Management (ITSM), application development, JavaScript, and AI-driven solutions while studying toward the Certified System Administrator (CSA) and Certified Application Developer (CAD) certifications. My technical background also includes HTML, CSS, JavaScript, Node.js, Express, MongoDB, and React, with a focus on creating efficient, user-centered applications.
        </p>
      </div>

 {/* Center Column: Heading and Image */}
<div className="image-center">
  <h1>Passion Sparks Purpose!</h1>

  <div className="profile-image">
    <img src={ProfessionalPic} alt="Professional Picture" />
  </div>
</div>

    {/* Right Column: Skills */}
<div className="skills">
  <h2>Skills:</h2>

  <h3>Frontend Development</h3>
  <ul>
    <li>React</li>
    <li>JavaScript</li>
    <li>HTML</li>
    <li>CSS</li>
  </ul>

  <h3>Backend Development</h3>
  <ul>
    <li>Node.js</li>
    <li>Express</li>
    <li>MongoDB</li>
  </ul>

  <h3>Enterprise Technology</h3>
  <ul>
    <li>ServiceNow</li>
    <li>IT Service Management (ITSM)</li>
    <li>Workflow Automation</li>
  </ul>
</div>
    </Motion.div>
  );
};

export default About;

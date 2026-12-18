
import React, { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import '../Styling/Projects.css';

import ITMembers from "../assets/it-members.png";
import EmailPage from "../assets/email-page.png";
import TODO from "../assets/todo.png";
import WeatherApp from "../assets/weather-app.png";
import FoodApp from "../assets/mern-pizza.png";
import GitHubPic from "../assets/GitHub-image.png";
import EZCover from "../assets/EZCover-Project.png";

const Projects = () => {
  const [activeCard, setActiveCard] = useState(null);

  // Toggle the active card to show/hide details
  const handleCardClick = (index) => {
    setActiveCard((prev) => (prev === index ? null : index));
  };

  const renderProjectCard = (
    index,
    imageSrc,
    imageAlt,
    title,
    description,
    repoURL
  ) => (
    <div
      className="project-card"
      onClick={() => handleCardClick(index)}
      key={index}
    >
      <div className="image-wrapper" style={{ position: 'relative' }}>
        <img src={imageSrc} alt={imageAlt} className="project-image" />
      </div>

      {activeCard === index && (
        <div className="project-details">
          <h2>{title}</h2>
          <p>{description}</p>
          <p>
            <a href={repoURL} target="_blank" rel="noopener noreferrer">
              Check out the link to the project repository Here
            </a>
          </p>
        </div>
      )}

      <a
        className="github-link"
        href={repoURL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => e.stopPropagation()}
      >
        <img src={GitHubPic} alt="GitHub Repository" />
      </a>
    </div>
  );

  return (
    <Motion.div
      className="projects-section"
      id="projects"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.6 }}
    >
      <section className="projects-header-section">
        <h1 className="projects-header">Code, Create, and Innovate</h1>
      </section>

      <section className="projects-content">

        {/* First row: Three project cards */}
        <div className="projects-container">
          {renderProjectCard(
            0,
            ITMembers,
            "IT Members Page",
            "IT Team Members Page",
            "Developed an IT Team Members Page for NPower University, featuring a user-friendly form to add new team members with inputs for first name, last name, role, and email. Implemented a dynamic table to display and manage the team member list.",
            "https://github.com/Tmburns0/path2tech_html_assignment"
          )}

          {renderProjectCard(
            1,
            EmailPage,
            "HTML Page with CSS Styling",
            "HTML Page with CSS Styling",
            "Designed and implemented a user-friendly email interface featuring a sleek, non-functional sidebar for navigation, a personalized welcome message, and a compose button. Built with HTML, CSS, and responsive design.",
            "https://github.com/Tmburns0/Email-Template"
          )}

          {renderProjectCard(
            2,
            TODO,
            "JavaScript TODO List Application",
            "JavaScript Project: TODO List",
            "Developed a CLI-based TODO list application using JavaScript and Node.js, featuring functionalities to add tasks, remove tasks, mark tasks as complete, and display the total number of tasks.",
            "https://github.com/Tmburns0/path2tech_JavascriptProject"
          )}
        </div>

        {/* Second row: Three project cards */}
        <div className="double-row">
          {renderProjectCard(
            3,
            WeatherApp,
            "React Weather Project",
            "React: Weather Project",
            "Created a React weather application that displays default location weather on load, allows users to search for new locations, and dynamically fetches data from an external API, ensuring secure API key handling and modular design.",
            "https://github.com/Tmburns0/Weather-App-Template"
          )}

          {renderProjectCard(
            4,
            FoodApp,
            "Food Ordering Website",
            "CAPSTONE Project: Food Ordering Website",
            "Developed a full-stack Food Ordering application as a capstone project using the MERN stack. Key features include user authentication, profiles, order management, a detail page, Stripe payment integration, and responsive design.",
            "https://github.com/Tmburns0/Journey-Pizza-Mern"
          )}

{renderProjectCard(
  5,
  EZCover,
  "EZCover ServiceNow Application",
  "EZCover: ServiceNow PTO Management",
  "Developed EZCover, a ServiceNow application that streamlines PTO requests and ensures seamless team coverage when employees or managers are unavailable. Features include group availability checks, manager alerts for scheduling conflicts, delegated approvals, and automated task reassignment to prevent assignments to unavailable team members. Built with secure access controls, a custom data model, and automated workflows, EZCover simplifies PTO management and maintains team productivity.",
  "https://www.youtube.com/watch?v=6O9O1iVUBkI"
)}
        </div>

      </section>
    </Motion.div>
  );
};

export default Projects;


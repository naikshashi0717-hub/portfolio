import React from "react";
import "./DetailsPages.css";

const ProjectsDetails = () => {
  const PROJECT_DETAILS = [
    {
      title: "Weather & Project Lookup",
      description: `I built this web application to provide quick, real-time weather
          updates and country details through a clean interface. By integrating
          both the Open-Meteo API and the CountryStateCity API
          api.countrystatecity.in, the app lets users look up
          locations by country and ISO2 codes while stacking previous searches
          cleanly downward for easy reference. I also implemented native browser
          Back-button navigation so users can move through their lookup history
          naturally without extra UI buttons, and I deployed the finished build
          on Vercel while hosting the source code in my My-Projects
          GitHub repository.`,
      tech: ["HTML5", "CSS3", "JavaScript", "REST APIs", "Vercel"],
    },
    {
      title: "Personal Portfolio",
      description: `This portfolio began as a multi-page HTML, CSS, and JavaScript website
          published in my personal-portfolio repository on GitHub,
          and I later expanded it into a modern React application using Vite and
          react-router-dom. It features dedicated standalone pages
          for About, Skills, Projects, and Education, along with a persistent
          light and dark theme toggle powered by CSS variables and
          localStorage. The layout follows a minimal dark
          monochrome aesthetic with clean typography, timeline alignment, and
          responsive cards designed to present my work clearly to recruiters`,
      tech: ["React.js", "Vite", "React Router", "CSS", "GitHub"],
    },
    {
      title: "Personal Expense Tracker",
      description: `Developed as a collaborative college project with a four-member team,
          the Personal Expense Tracker helps users record, organize, and
          calculate their daily expenses in one place. Rather than relying on a
          separate backend database for this version, we used browser
          localStorage to store user credentials and persist
          expense records so that personal data stays saved even after the user
          logs out and returns later. Working on this project strengthened my
          ability to coordinate tasks in a team, manage client-side state, and
          design straightforward interfaces for everyday calculations.`,
      tech: ["HTML5", "CSS3", "JavaScript"],
    },
  ];
  return (
    <section className="DetailPage">
      <h1 className="HeadTag">PROJECTS</h1>
      {PROJECT_DETAILS.map(({ title, description, tech }) => (
        <div className="DetailCard" key={title}>
          <div className="projectInfo">
            <span className="HeadTag2">{title}</span>
            <div className="techList">
              <span className="techHeading">
                <strong>Tech Stack : </strong>
              </span>
              {tech.map((lang) => (
                <p className="techpills" key={lang}>
                  {lang}
                </p>
              ))}
            </div>
          </div>
          <p className="para" style={{ marginTop: "10px" }}>
            {description}
          </p>
        </div>
      ))}
    </section>
  );
};

export default ProjectsDetails;

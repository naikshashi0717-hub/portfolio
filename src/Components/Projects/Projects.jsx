import React from "react";
import "./Projects.css";
import "../Animations/Animation.css";

const Projects = () => {
  const PROJECTS_DATA = [
    {
      title: "Weather & Country Lookup",
      status: "Live",
      description:
        "A responsive web app that fetches real-time weather conditions and detailed country information using RESTful APIs, deployed on Vercel.",
      tech: ["HTML5", "CSS3", "JavaScript", "REST APIs", "Vercel"],
    },
    {
      title: "Personal Portfolio Website",
      status: "Live",
      description:
        "A dark-mode, recruiter-focused developer portfolio built with React.js, featuring responsive grid layouts, Lucide icons, and resume download.",
      tech: ["React.js", "CSS3", "Vite"],
    },
    {
      title: "TextUtils (React Web page)",
      status: "Live",
      description:
        "A React text-utility web app styled with Bootstrap featuring instant text transformations and a light/dark mode toggle.",
      tech: ["React.js", "Bootstrap", "JavaScript"],
    },
  ];
  return (
    <section id="projects" className="ProjectSection">
      <h2 className="ProjectsHeading">PROJECTS</h2>

      <div className="ProjectsGrid">
        {PROJECTS_DATA.map(({ title, status, description, tech }) => (
          <div className="ProjectCard" key={title}>
            <div className="ProjectHeader">
              <h3 className="ProjectTitle">{title}</h3>
              <span className="ProjectStatus">{status}</span>
            </div>
            <p className="ProjectDescp ">{description}</p>

            <div className="projectTech">
              {tech.map((item) => (
                <span className="TechPill" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;

import React from "react";
import "./DetailsPages.css";
import "../Components/Animations/Animation.css";

const AboutDetails = () => {
  return (
    <section className="DetailPage">
      <h1 className="HeadTag">ABOUT ME</h1>

      <div className="DetailCard">
        <h2 className="HeadTag2">Who I am</h2>
        <p className="AbouDetailPara">
          I'm <strong>Shashidhara Venkatesh Naik</strong>, a 2026 BCA graduate
          from Udupi College of Professional Studies (affiliated with Mangalore
          University, 7.31 CGPA). I focus on building clean, responsive web
          applications with React.js, JavaScript, HTML, CSS, and Python.
        </p>
      </div>

      <div className="DetailCard">
        <h2 className="HeadTag2">How I work</h2>
        <p className="AbouDetailPara">
          I learn by building projects from scratch, debugging directly in the
          browser console, and practicing data structures and algorithms in
          Python and JavaScript. I prefer minimal, dark-mode interfaces with
          clear structure and smooth responsiveness.
        </p>
      </div>
      <div className="DetailCard">
        <h2 className="HeadTag2">What I'm Looking For</h2>
        <p className="AbouDetailPara">
          I'm actively looking for entry-level{" "}
          <strong>Frontend Developer</strong>,{" "}
          <strong>Full-Stack Web Developer</strong>, or software engineering
          internships.
        </p>
      </div>
      <div className="DetailCard">
        <h2 className="HeadTag2">Quick Facts</h2>
        <ul className="DetailList">
          <li>
            <strong>Degree:</strong> BCA (2026) — 7.31 CGPA
          </li>
          <li>
            <strong>Core Stack:</strong> React.js, JavaScript, HTML, CSS,
            Python, MySQL
          </li>
          <li>
            <strong>Tools:</strong> Git, GitHub, Vite, VS Code, Vercel
          </li>
          <li>
            <strong>Focus:</strong> Responsive UI, REST API integration, Problem
            Solving
          </li>
        </ul>
      </div>
    </section>
  );
};

export default AboutDetails;

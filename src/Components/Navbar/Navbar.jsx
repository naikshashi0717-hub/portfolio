import React, { useEffect, useState } from "react";
import "./Navbar.css";
import "../Animations/Animation.css";
import { CodeXml, Moon, Sun } from "lucide-react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const [Theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "dark";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", Theme);
    localStorage.setItem("theme", Theme);
  }, [Theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };
  return (
    <header className="navbar-wrapper">
      <div className="nav-container ">
        <p className="short-name name-animation0">
          <CodeXml className="codeicon" />
          SHASHI NAIK
        </p>
        <nav>
          <NavLink className="nav-link btn-animation" to="/" end>
            HOME
          </NavLink>
          <NavLink className="nav-link btn-animation" to="/about">
            ABOUT
          </NavLink>
          <NavLink className="nav-link btn-animation" to="/skills">
            SKILLS
          </NavLink>
          <NavLink className="nav-link btn-animation" to="/projects">
            PROJECTS
          </NavLink>
          <NavLink className="nav-link btn-animation" to="/education">
            EDUCATION
          </NavLink>
          <button
            className="nav-link btn-animation"
            onClick={toggleTheme}
            style={{ background: "none", border: "none", cursor: "pointer" }}
            aria-label="Toggle dark and light theme"
          >
            {Theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;

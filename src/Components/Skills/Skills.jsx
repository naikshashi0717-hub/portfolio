import React from "react";
import "./Skills.css";
import "../Animations/Animation.css";
import { Globe, Database, Cpu, Server } from "lucide-react";

const Skills = () => {
  const SKILSS_DATA = [
    {
      title: "Frontend Development ",
      icon: Globe,
      accent: "var(--text-color)",
      item: [
        "HTML5",
        "CSS3",
        "JavaScript(ES6+)",
        "React.js",
        "Bootstrap",
        "Tailwind CSS",
      ],
    },
    {
      title: "Backend & APIs",
      icon: Server,
      accent: "var(--text-color)",
      item: ["Python", "RESTful APIs"],
    },
    {
      title: "Database & Tools",
      icon: Database,
      accent: "var(--text-color)",
      item: ["MySQL"],
    },
    {
      title: "DevOps & Workflow",
      icon: Cpu,
      accent: "var(--text-color)",
      item: ["Git", "GitHub", "Vercel", "VS Code"],
    },
  ];
  return (
    <>
      <section className="SkillsSection" id="skillsId">
        <h2 className="headTag">SKILLS</h2>

        <div className="SkillsContainer">
          {SKILSS_DATA.map(({ title, icon: Icon, accent, item }) => (
            <div className="SkillsInfo" key={title}>
              <div className="iconBox" style={{ color: accent }}>
                <Icon className="icons" />
                <h3 className="webdevhead">{title}</h3>
              </div>
              <div className="languagelist">
                {item.map((lang) => (
                  <p className="languages" key={lang}>
                    {lang}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Skills;

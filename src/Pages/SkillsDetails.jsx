import React, { useMemo } from "react";
import "./DetailsPages.css";

const SkillsDetails = () => {
  const SKILLS_DETAILS = [
    {
      category: "Frontend",
      skills: [
        { names: "HTML5", icon: "/Skills/html5.svg" },
        { names: "CSS3", icon: "/Skills/css3.svg" },
        { names: "JavaScript", icon: "/Skills/javascript.svg" },
        { names: "React.js", icon: "/Skills/react.svg" },
        { names: "Bootstrap", icon: "/Skills/bootstrap.svg" },
        { names: "Tailwind CSS", icon: "/Skills/tailwindcss.svg" },
      ],
    },
    {
      category: "Backend",
      skills: [{ names: "Python", icon: "/Skills/python.svg" }],
    },
    {
      category: "Database",
      skills: [{ names: "MySQL", icon: "/Skills/mysql.svg" }],
    },
    {
      category: "DevOps & Tools",
      skills: [
        { names: "Git & GitHub", icon: "/Skills/github.svg" },
        { names: "VS Code", icon: "/Skills/vscode.svg" },
        { names: "Vercel", icon: "/Skills/vercel.svg" },
      ],
    },
  ];
  const randomstyle = useMemo(() => {
    const style = {};
    SKILLS_DETAILS.forEach(({ skills }) => {
      skills.forEach(({ names }) => {
        style[names] = {
          animationDuration: `${3.5 + Math.random() * 3.5}s`,
          animationDelay: `-${Math.random() * 5}s`,
          animationDirection: Math.random() > 0.5 ? "normal" : "reverse",
        };
      });
    });
    return style;
  }, []);
  return (
    <section className="DetailPage">
      <h1 className="HeadTag">SKILLS &amp; TECHNOLOGIES</h1>
      <div className="DetailCard">
        {SKILLS_DETAILS.map(({ category, skills }) => (
          <div className="SkillCategoryBlock" key={category}>
            <div className="SkillCategoryPill">{category}</div>
            <div className="SkillCircleGrid">
              {skills.map(({ names, icon }) => (
                <div
                  style={randomstyle[names]}
                  className="SkillItem"
                  key={names}
                >
                  <div className="SkillCircle">
                    <img src={icon} alt={names} className="SkillIconImg" />
                  </div>
                  <span className="SkillName">{names}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SkillsDetails;

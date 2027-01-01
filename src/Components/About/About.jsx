import React from "react";
import "./About.css";

const About = () => {
  const ABOUT_ME = [
    {
      para: "I am a 2026 BCA graduate from Mangalore University with a strong passion for frontend and full-stack web development. I specialize in building clean, responsive user interfaces using HTML5, CSS3, JavaScript (ES6+), React.js, Bootstrap, and Tailwind CSS, backed by Python, MySQL, and RESTful APIs. I love learning by building—from deploying my live Weather & Country Lookup application on Vercel to practicing data structures, algorithms, and clean Git/GitHub workflows every day. Currently, I am focused on growing as a developer and looking for entry-level opportunities where I can contribute to real-world products while continuing to master full-stack engineering.",
    },
  ];
  return (
    <>
      <section className="AboutSection" id="AboutId">
        <h2 className="AboutHeading">ABOUT ME</h2>
        <div className="AboutContainer">
          {ABOUT_ME.map(({ para }) => (
            <div className="AboutCard" key={para}>
              <p className="AboutPara">{para}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default About;

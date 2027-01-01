import React from "react";
import "./Name.css";
import "./Code.css";
import "./PorjectLink.css";
import "../Animations/Animation.css";
import { XIcon, Square, Minus } from "lucide-react";
import { Link } from "react-router-dom";

const Nameinfo = () => {
  const MY_DETAILS = [
    {
      myname: "Shashidhara Venkatesh Naik",
      myOccupation: "Frontend / Web Developer",
      detail: ` Frontend / Web developer
            focused on building clean, responsive applications, aim to build
            high-performance web application using modern technologies and clean
            code principles.`,
    },
  ];
  return (
    <>
      <section className="NameSection" id="nameId">
        <div className="NameContainer">
          {MY_DETAILS.map(({ myname, myOccupation, detail }) => (
            <React.Fragment key={myname}>
              <div className="NameCard">
                <p className="NamePara name-animation1">{myname}</p>
              </div>

              <div className="NameOccupation" key={myOccupation}>
                <p className="NameOccuPara">{myOccupation}</p>
                <p className="Namedetails">{detail}</p>
              </div>

              <div className="ProjectLinkContainer">
                <Link to="/projects" className="ProjBtn primaryBtn">
                  View My Projects
                </Link>

                <a
                  href="/Shashidhara Venkatesh Naik Resume.pdf"
                  className="ProjBtn primaryBtn"
                  download="Shashidhara Venkatesh Naik Resume (1)"
                >
                  Download Resume
                </a>
              </div>
            </React.Fragment>
          ))}

          <div className="CodeCard">
            <div className="CodeHeader">
              <span className="FileName">Developer.jsx</span>
              <div className="WindowsIcons">
                <span className="minus icon">
                  <Minus size={14} strokeWidth={1} />
                </span>
                <span className="square icon">
                  <Square size={12} strokeWidth={1} />
                </span>
                <span className="X icon">
                  <XIcon size={14} strokeWidth={1} />
                </span>
              </div>
            </div>
            <pre className="CodeBody">
              <code>
                <span className="keyword">const</span>{" "}
                <span className="variable">developer</span> = {"{\n"} name:{" "}
                <span className="string">'Shashidhara Venkatesh Naik'</span>
                {"\n "}
                role: <span className="string">'Frontend / Web Developer'</span>
                {"\n "}
                skills:[
                <span className="string">'HTML5'</span>,{" "}
                <span className="string">'CSS3'</span>,{" "}
                <span className="string">'JavaScript'</span>,{" "}
                <span className="string">'React.js'</span>,{"\n "}
                {"        "}
                <span className="string">'Bootstrap'</span>,{" "}
                <span className="string">'Tailwind CSS'</span>,{" "}
                <span className="string">'Python'</span>,{" "}
                <span className="string">'MySQL'</span>],{" \n"} currentFocus:{" "}
                <span className="string">'Full-Stack web development'</span>
                {"\n}"};{"\n\n"}
                <span className="variable">developer</span>.
                <span className="func">chancesInfinity</span>();
              </code>
            </pre>
          </div>
        </div>
      </section>
    </>
  );
};

export default Nameinfo;

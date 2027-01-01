import React from "react";
import "./Education.css";

const Eduction = () => {
  const EDUCATION_DETAILS = [
    {
      level: "SSLC",
      institution: "Prashanti English Medium Higher Primary school",
      address:
        "Prashanti Vana, Kanakadasa Lane, near Fish Market, Halgeri, Siddapur, Karnataka 581355",
    },
    {
      level: "PUC (Science)",
      institution: "Govt PU College",
      address: "Nanikotta, Tyagli, Karnataka 581340",
    },
    {
      level: "Degree (BCA)",
      institution: "Udupi College Of Professional Studies",
      address:
        " S.No. 421, opp. CIBM, Manipal, Shivalli, Ananth Nagar, Udupi, Karnataka 576104",
    },
  ];
  return (
    <section className="EducationSection" id="EducationId">
      <h2 className="EducationHead">EDUCATION</h2>
      <div className="EductaionContainer">
        {EDUCATION_DETAILS.map(({ level, institution, address }) => (
          <div className="EducationCard" key={level}>
            <span className="EducationLevel">{level}</span>
            <h3 className="EducationInstitution">{institution}</h3>
            <p className="EduationAdress">{address}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Eduction;

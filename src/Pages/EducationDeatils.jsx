import React from "react";
import "./DetailsPages.css";

const EducationDeatils = () => {
  return (
    <>
      <section className="DetailPage">
        <h1 className="HeadTag">EDUCATION</h1>

        <div className="DetailCard">
          <span className="HeadTag2">
            DEGREE (BCA) - Bachelor of Computer Applications{" "}
          </span>
          <p className="HeadTag3">
            <strong>Udupi College of Professional Studies</strong> -{" "}
            <a
              className="AddressLink"
              href="https://share.google/qkoggrcsZRnFtgRDt"
              target="_blank"
              rel="noopener noreferrer"
            >
              S.No. 421, opp. CIBM, Manipal, Shivalli, Ananth Nagar, Udupi,
              Karnataka 576104
            </a>
          </p>
          <p className="Duration">
            <strong>Duration:</strong> 6 semesters (Graduated 2026)
            &nbsp;|&nbsp; <strong>CGPA:</strong> 7.31
          </p>{" "}
          <ul className="DetailList" style={{ marginTop: "12px" }}>
            <li>
              <strong>Core Foundation:</strong> Data Structures &amp;
              Algorithms, Database Management Systems (MySQL), Object-Oriented
              Programming (Python), and Software Development Fundamentals.
            </li>
            <li>
              <strong>Web &amp; Frontend Focus:</strong> HTML5, CSS, JavaScript,
              React.js, Bootstrap, and Tailwind CSS, along with REST API{" "}
              integration and Git/GitHub version control.
            </li>
            <li>
              <strong>Practical Projects:</strong> Developed a Personal Expense{" "}
              Tracker as a college project with a 4-member team where users can
              calculate their daily expenses. We used localStorage to store user
              credentials and keep their data saved even after logging out.{" "}
            </li>
          </ul>
        </div>

        <div className="DetailCard">
          <span className="HeadTag2">
            Pre-University (2nd PUC) - Science Stream (Biology){" "}
          </span>
          <p className="HeadTag3">
            <strong>Govt PU College</strong> -{" "}
            <a
              className="AddressLink"
              href="https://share.google/NF7OSUwbS5UrcIJ3R"
              target="_blank"
              rel="noopener noreferrer"
            >
              Nanikatta, Tyagli, Karnataka 581340
            </a>
          </p>

          <ul className="DetailList" style={{ marginTop: "12px" }}>
            <li>
              <strong>Stream:</strong> Pre-University Science with Biology.
            </li>
            <li>
              Completed Pre-University in 2023 with a specialization in Biology,
              passing with <strong>73%</strong>.{" "}
            </li>
          </ul>
        </div>

        <div className="DetailCard">
          <span className="HeadTag2">
            SSLC - Secondary School Leaving Certificate
          </span>
          <p className="HeadTag3">
            <strong>Prashanti English Medium Higher Primary School</strong> -{" "}
            <a
              className="AddressLink"
              href="https://share.google/r1wqS0stuKtmICddl"
              target="_blank"
              rel="noopener noreferrer"
            >
              Prashanti Vana, Kanakadasa Lane, near Fish Market, Halgeri,
              Siddapur, Karnataka 581355
            </a>
          </p>
          <ul className="DetailList" style={{ marginTop: "12px" }}>
            {" "}
            <li>
              Completed secondary school in English medium with a strong
              academic foundation in mathematics, science, and languages.
            </li>
          </ul>
        </div>
      </section>
    </>
  );
};

export default EducationDeatils;

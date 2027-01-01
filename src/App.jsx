import { Analytics } from "@vercel/analytics/react";

import "./Thread.css";
import About from "./Components/About/About";
import Eduction from "./Components/Education/Eduction";
import Nameinfo from "./Components/Name/Nameinfo";
import Navbar from "./Components/Navbar/Navbar";
import Projects from "./Components/Projects/Projects";
import Skills from "./Components/Skills/Skills";
import Footer from "./Components/Footer/Footer";
import { BrowserRouter, Route, Routes } from "react-router-dom";

// Pages
import AboutDetails from "./Pages/AboutDetails";
import SkillsDetails from "./Pages/SkillsDetails";
import ProjectsDetails from "./Pages/ProjectsDetails";
import EducationDeatils from "./Pages/EducationDeatils";
import AnimatedBg from "./Components/Background/AnimatedBg";
import ScrollToTop from "./Components/Scroll/ScrollToTop";

function HomePage() {
  return (
    <>
      <Nameinfo />
      <main className="portfolio-thread">
        <div className="thread-item">
          <About />
        </div>
        <div className="thread-item">
          <Skills />
        </div>
        <div className="thread-item">
          <Projects />
        </div>
        <div className="thread-item">
          <Eduction />
        </div>
      </main>
    </>
  );
}
export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div style={{ position: "relative", minHeight: "100vh" }}>
        <AnimatedBg />
        <div style={{ position: "relative", zIndex: 1 }}>
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutDetails />} />
            <Route path="/skills" element={<SkillsDetails />} />
            <Route path="/projects" element={<ProjectsDetails />} />
            <Route path="/education" element={<EducationDeatils />} />
          </Routes>
          <Footer />
        </div>
      </div>
    </BrowserRouter>
  );
}

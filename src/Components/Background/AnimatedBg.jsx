import React from "react";
import "./AnimatedBg.css";

const AnimatedBg = () => {
  return (
    <div className="bg-animation-container" aria-hidden="true">
      <div className="bg-panel panel-top-left" />
      <div className="bg-panel panel-top-right" />
      <div className="bg-panel panel-mid-right" />
      <div className="bg-panel panel-bottom-left" />
      <div className="bg-panel panel-bottom-center" />

      <div className="bg-glow-dust" />
    </div>
  );
};

export default AnimatedBg;

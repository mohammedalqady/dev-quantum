import React from "react";

import xLogo from "../../../assets/xIcon.png";

import styles from "../../../styles/x.module.css";
const { main, logo } = styles;

const X = () => {
  const xUrl = "https://x.com/Quantum_AGI";

  return (
    <div>
      <a href={xUrl} target="_blank" rel="noopener noreferrer">
        <img className={logo} src={xLogo} alt="x" />
      </a>
    </div>
  );
};

export default X;

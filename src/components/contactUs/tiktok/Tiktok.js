import React from "react";

import tiktokLogo from "../../../assets/tiktoklogo.png";

import styles from "../../../styles/tiktok.module.css";
const { main, logo } = styles;

const Tiktok = () => {
  const tiktokUrl = "https://www.tiktok.com/@quantumagi";

  return (
    <div>
      <a href={tiktokUrl} target="_blank" rel="noopener noreferrer">
        <img className={logo} src={tiktokLogo} alt="TikTok" />
      </a>
    </div>
  );
};

export default Tiktok;

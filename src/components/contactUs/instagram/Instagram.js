import React from "react";
import inst from "../../../assets/instalogo.png";

import styles from "../../../styles/instagram.module.css";
const { main, logo } = styles;

const Instagram = () => {
  const instagramUrl = "https://www.instagram.com/quantumagagi";

  return (
    <div className={main}>
      <a href={instagramUrl} target="_blank">
        <img src={inst} alt="Insta" className={logo} />
      </a>
    </div>
  );
};

export default Instagram;

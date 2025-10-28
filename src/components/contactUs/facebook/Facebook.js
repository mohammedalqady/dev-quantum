import React from "react";
import face from "../../../assets/faceLogo.png";

import styles from "../../../styles/facebook.module.css";
const { main, logo } = styles;

const Facebook = () => {
  const facebookUrl = "https://www.facebook.com/profile.php?id=61576785892350";

  return (
    <div className={main}>
      <a href={facebookUrl} target="_blank">
        <img src={face} alt="face" className={logo} />
      </a>
    </div>
  );
};

export default Facebook;

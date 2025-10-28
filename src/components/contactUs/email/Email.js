import React from "react";
import emailLogo from "../../../assets/emailLogo.png";

import styles from "../../../styles/email.module.css";
const { main, logo } = styles;

const Email = () => {
  return (
    <div className={main}>
      <a href="mailto:QuantumAGI2@gmail.com">
        <img src={emailLogo} className={logo} />
      </a>
    </div>
  );
};

export default Email;

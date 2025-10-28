import React from "react";
import { Container } from "react-bootstrap";
import logo from "../../assets/gamingImg.png";

import styles from "../../styles/Grouptitle1.module.css";
const { grouptitle, grouptext, sp1, sp2, logo1 } = styles;

const GrouptitleGaming = () => {
  return (
    <Container className={grouptitle}>
      <div className={grouptext}>
        <span className={sp1}>Gaming</span>

        <span className={sp2}>laptop</span>
      </div>
      <div>
        <img className={logo1} src={logo} />
      </div>
    </Container>
  );
};

export default GrouptitleGaming;

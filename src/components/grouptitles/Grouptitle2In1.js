import React from "react";
import { Container } from "react-bootstrap";
import logo from "../../assets/grouptitle1.png";

import styles from "../../styles/Grouptitle1.module.css";
const { grouptitle, grouptext, sp1, sp2, sp3, sp4, logo1 } = styles;

const Grouptitle2In1 = () => {
  return (
    <Container className={grouptitle}>
      <div className={grouptext}>
        <span className={sp1}>2</span>
        <span className={sp2}>in</span>
        <span className={sp3}>1</span>
        <span className={sp4}>laptop</span>
      </div>
      <div>
        <img className={logo1} src={logo} />
      </div>
    </Container>
  );
};

export default Grouptitle2In1;

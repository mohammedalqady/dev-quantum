import React from "react";

import newhard from "../../assets/hard-new.jpg"
import UsedHardware from "./used/UsedHardware";
import { Link } from "react-router-dom";

import styles from "../../styles/hardWare.module.css";
const { main, childr, im1, im2 } = styles;

const Hardware = () => {
  return (
    <div className={main}>
      <div>
        <Link to="/hardware/new" className={childr}>
          <img className={im1} src={newhard} />
          <h3>new</h3>
        </Link>
      </div>
      
      
        <Link to="/hardware/used" className={childr}>
          <img className={im2} src={im1} />
          <h3>used</h3>
        </Link>
      
    </div>
  );
};

export default Hardware;

import React from "react";
import { Link } from "react-router-dom";

import hardware from "../../assets/hard.png";
import im2 from "../../assets/soft.png";
import im3 from "../../assets/maint.png";

import styles from "../../styles/sections.module.css";
const { conta, head, contshildren, childr, icon, par } = styles;

const Sections = () => {
  return (
    <div className={conta}>
      <h2 className={head}>Sections</h2>

      <div className={contshildren}>
        <Link to="/hardware" className={childr}>
          <img className={icon} src={hardware} />
          <p className={par}>hardware</p>
        </Link>

        <Link to="/section/software" className={childr}>
          <img className={icon} src={im2} />
          <p className={par}>software</p>
        </Link>

        <Link to="/section/maintenance" className={childr}>
          <img className={icon} src={im3} />
          <p className={par}>maintenance</p>
        </Link>
      </div>
    </div>
  );
};

export default Sections;

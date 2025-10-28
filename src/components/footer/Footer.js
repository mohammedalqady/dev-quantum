import { useState } from "react";

import homeic from "../../assets/home.png";
import homeiccolor from "../../assets/homeColor.png";
import locationic from "../../assets/location.png";
import locationiccolor from "../../assets/locationColor.png";
import sectionic from "../../assets/section.png";
import sectioniccolor from "../../assets/sectionColor.png";
import cartic from "../../assets/cart.png";
import carticcolor from "../../assets/cartColor.png";
import loginic from "../../assets/login.png";
import loginiccolor from "../../assets/loginColor.png";

import styles from "../../styles/footer.module.css";
import { Link } from "react-router-dom";

const {
  footerContainer,
  footercontentmobile,
  homeicon,
  locationicon,
  sectionicon,
  carticon,
  loginicon,
  footercontent,
} = styles;

const Footer = () => {
  const [icon1, setIcon1] = useState(true);
  const [icon2, setIcon2] = useState(false);
  const [icon3, setIcon3] = useState(false);
  const [icon4, setIcon4] = useState(false);
  const [icon5, setIcon5] = useState(false);

  const action1 = () => {
    return (
      setIcon1(true) &
      setIcon2(false) &
      setIcon3(false) &
      setIcon4(false) &
      setIcon5(false)
    );
  };
  const action2 = () => {
    return (
      setIcon2(true) &
      setIcon1(false) &
      setIcon3(false) &
      setIcon4(false) &
      setIcon5(false)
    );
  };
  const action3 = () => {
    return (
      setIcon3(true) &
      setIcon1(false) &
      setIcon2(false) &
      setIcon4(false) &
      setIcon5(false)
    );
  };
  const action4 = () => {
    return (
      setIcon4(true) &
      setIcon1(false) &
      setIcon2(false) &
      setIcon3(false) &
      setIcon5(false)
    );
  };
  const action5 = () => {
    return (
      setIcon5(true) &
      setIcon1(false) &
      setIcon2(false) &
      setIcon3(false) &
      setIcon4(false)
    );
  };

  return (
    <div className={footerContainer}>
      <div className={footercontentmobile}>
        <Link to="/">
          <img
            onClick={action1}
            src={icon1 === true ? homeic : homeiccolor}
            className={homeicon}
          />
        </Link>
        <Link to="/location">
          <img
            onClick={action2}
            src={icon2 === true ? locationic : locationiccolor}
            className={locationicon}
          />
        </Link>
        <Link to="/section">
          <img
            onClick={action3}
            src={icon3 === true ? sectionic : sectioniccolor}
            className={sectionicon}
          />
        </Link>
        <Link to="/cart">
          <img
            onClick={action4}
            src={icon4 === true ? cartic : carticcolor}
            className={carticon}
          />
        </Link>
        <Link to="/login">
          <img
            onClick={action5}
            src={icon5 === true ? loginic : loginiccolor}
            className={loginicon}
          />
        </Link>
      </div>
      <h4 className={footercontent}>
        © 2025 Quantum Agi ecommerce. All rights reserved.
      </h4>
    </div>
  );
};

export default Footer;

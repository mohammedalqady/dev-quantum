import React, { useState, useRef, useEffect } from "react";
import buttonList from "../../assets/hedariconside.png";
import cartIcon from "../../assets/cart.png";
import loginIcon from "../../assets/login.png";
import sectionIcon from "../../assets/section.png";
import locationIcon from "../../assets/location.png";

import styles from "../../styles/buttonList.module.css";
import { Link } from "react-router-dom";

const { icon, container, show, hiden, cart } = styles;

const ButtonList = () => {
  const [open, setOpen] = useState(false);

  const buttonRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (buttonRef.current && !buttonRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);

    // return () => {
    //   document.removeEventListener("mousedown", handleClickOutside);
    // };
  }, []);

  const change = () => {
    setOpen(!open);
  };

  return (
    <div className={container} ref={buttonRef}>
      <img onClick={change} className={icon} src={buttonList} alt="" />
      <div className={`${open ? show : hiden}`}>
        <Link to="/cart" onClick={change}>
          <img className={cart} src={cartIcon} alt="" />
          cart
        </Link>
        <Link to="/login" onClick={change}>
          <img className={cart} src={loginIcon} alt="" />
          login
        </Link>
        <Link to="/section" onClick={change}>
          <img className={cart} src={sectionIcon} alt="" />
          sections
        </Link>
        <Link to="/aboutus" onClick={change}>
          about us
        </Link>
        <Link to="/location" onClick={change}>
          <img className={cart} src={locationIcon} alt="" />
          location
        </Link>
      </div>
    </div>
  );
};

export default ButtonList;

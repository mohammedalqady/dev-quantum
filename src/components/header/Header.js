import React from "react";
import mainlogo from "../../assets/icon.png";
import { IoSearch } from "react-icons/io5";
import { FcAbout } from "react-icons/fc";
import { Link } from "react-router-dom";

import styles from "../../styles/header.module.css";
import Search from "./Search";
import ButtonList from "./ButtonList";
const { contain, icon1 } = styles;

const Header = () => {
  return (
    <div className={contain}>
      <Link to="/">
        <img className={icon1} src={mainlogo} alt="home" />
      </Link>
      <Search />
      <ButtonList />
    </div>
  );
};

export default Header;

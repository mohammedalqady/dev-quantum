import React from "react";

import WhatsApp from "../contactUs/whats/WhatsApp";
import Email from "../contactUs/email/Email";
import Instagram from "../contactUs/instagram/Instagram";
import Tiktok from "../contactUs/tiktok/Tiktok";
import Facebook from "../contactUs/facebook/Facebook";
import X from "../contactUs/x/X";

import styles from "../../styles/sideBar.module.css";
const { sidebarhiden } = styles;

const SideBar = () => {
  return (
    <div className={sidebarhiden}>
      <div>
        <br />
        <Instagram />
        <Tiktok />
        <Facebook />
        <X />
        <WhatsApp />
        <Email />
      </div>
    </div>
  );
};

export default SideBar;

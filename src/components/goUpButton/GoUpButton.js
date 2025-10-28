import React, { useEffect, useState } from "react";
import arrow from "../../assets/arrownew.png"

import styles from "../../styles/goUpButton.module.css";
const { buttonConta, upButton } = styles;

const GoUpButton = () => {
  const [showTopBtn, setShowTopBtn] = useState(false);
  useEffect(() => {
    window.addEventListener("scroll", () => {
      if (window.scrollY >= 150) {
        setShowTopBtn(true);
      } else {
        setShowTopBtn(false);
      }
    });
  }, []);

  // window.onscroll = function () {
  //   console.log(this.scrollY);
  // };
  const goToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  return (
    <div className={buttonConta}>
      {showTopBtn && <img src={arrow} className={upButton} onClick={goToTop} />}
    </div>
  );
};

export default GoUpButton;

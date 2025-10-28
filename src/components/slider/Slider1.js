import React from "react";

import styles from "../../styles/slider1.module.css";
const { galery, detail, shopbuton, buttontext } = styles;

const Slider1 = () => {
  return (
    <div className={galery}>
      <div className={detail}>
        {/* <button className={shopbuton}>
          <span className={buttontext}>
            shop now
          </span>
        </button> */}
      </div>
    </div>
  );
};

export default Slider1;

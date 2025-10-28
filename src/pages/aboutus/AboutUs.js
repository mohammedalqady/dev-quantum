import React from "react";
import { useTypewriter, Cursor } from "react-simple-typewriter";
import { Container } from "react-bootstrap";

import styles from "../../styles/aboutUs.module.css";

const { cover, dics } = styles;

const AboutUs = () => {
  const [text] = useTypewriter({
    words: [
      "Welcome to Quantum AGI Tech Store - your one-stop-shop for laptops, iPads, PlayStation consoles, PCs, and more. Not only do we offer the latest tech gadgets, but we also provide top-notch maintenance services for software and hardware. Experience the Quantum AGI difference today!",
    ],
    loop: {},
    typeSpeed: 95,
    // deleteSpeed: 60,
  });
  return (
    <div className={cover}>
      <Container className={dics}>
        <h3>
          {" "}
          <span>{text}</span>
          <span>
            <Cursor />
          </span>
        </h3>
      </Container>
    </div>
  );
};

export default AboutUs;

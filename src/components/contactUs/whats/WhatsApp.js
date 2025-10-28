import whatsappLogo from "../../../assets/whats.png";

import styles from "../../../styles/whats.module.css";
const { logo } = styles;

const WhatsApp = () => {
  // const phoneNumber = "00201099495082";

  const whatsUrl = "https://wa.me/qr/36UZYTF6D6YWO1";
  // const whatsUrl = "https://wa.me/qr/CEWIS2GKNEIIM1";

  return (
    <div>
      <a href={whatsUrl} target="_blank" rel="noopener noreferrer">
        <img className={logo} src={whatsappLogo} alt="whats" />
      </a>
    </div>
  );
};

export default WhatsApp;

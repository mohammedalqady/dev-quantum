// import { Container } from "react-bootstrap";
import { Outlet } from "react-router-dom";
import Footer from "../components/footer/Footer";
import Header from "../components/header/Header";
import SideBar from "../components/sidebar/SideBar";

import styles from "../styles/mainLayout.module.css";
const { container,wrapper } = styles;

const MainLayout = () => {
  return (
    <div className={container}>
      <Header />
      <SideBar />
      <div className={wrapper}>
        <Outlet />
      </div>
      <Footer />
    </div>
  );
};

export default MainLayout;

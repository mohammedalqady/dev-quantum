import React, { useState } from "react";
import { Link } from "react-router-dom";
import arrow from "../../assets/smallarrow.png";

import styles from "../../styles/leftboard.module.css";
const {
  cont,
  parent,
  child,
  imgarrow,
  lin,
  imgarrowreverce,
  childNew1,
  childNew2,
  childNew3,
  childNew4,
  childNew5,
  childNew6,
  disapper,
} = styles;

const LeftBoard = () => {
  const [openpro, setOpenpro] = useState(false);
  const [opencateg, setOpencateg] = useState(false);
  const [openbrand, setOpenbrand] = useState(false);
  const [openuser, setOpenuser] = useState(false);
  const [opencart, setOpencart] = useState(false);
  const [openhome, setOpenhome] = useState(false);

  const showPro = () => {
    return (
      setOpenpro(!openpro) &
      setOpencateg(false) &
      setOpenbrand(false) &
      setOpenuser(false) &
      setOpencart(false) &
      setOpenhome(false)
    );
  };
  const showCateg = () => {
    return (
      setOpencateg(!opencateg) &
      setOpenpro(false) &
      setOpenbrand(false) &
      setOpenuser(false) &
      setOpencart(false) &
      setOpenhome(false)
    );
  };
  const showBrand = () => {
    return (
      setOpenbrand(!openbrand) &
      setOpenpro(false) &
      setOpencateg(false) &
      setOpenuser(false) &
      setOpencart(false) &
      setOpenhome(false)
    );
  };
  const showUser = () => {
    return (
      setOpenuser(!openuser) &
      setOpenpro(false) &
      setOpencateg(false) &
      setOpenbrand(false) &
      setOpencart(false) &
      setOpenhome(false)
    );
  };
  const showCart = () => {
    return (
      setOpencart(!opencart) &
      setOpenpro(false) &
      setOpencateg(false) &
      setOpenbrand(false) &
      setOpenuser(false) &
      setOpenhome(false)
    );
  };
  const showHome = () => {
    return (
      setOpenhome(!openhome) &
      setOpenpro(false) &
      setOpencateg(false) &
      setOpenbrand(false) &
      setOpenuser(false) &
      setOpencart(false)
    );
  };

  return (
    <div className={cont}>
      <div className={parent}>
        <Link className={lin} to="/dashboard">
          <div className={child}>
            <img className={imgarrowreverce} src={arrow} alt="" />
            Admin Dashboard
          </div>
        </Link>
      </div>

      <div className={parent} onClick={showPro}>
        <div className={child}>
          Products Management
          <img className={imgarrow} src={arrow} alt="" />
        </div>
        <div className={openpro ? childNew1 : disapper}>
          <Link to="/addproduct">Create New Product</Link>
          <Link to="/productslist">Products List</Link>
        </div>
      </div>

      <div className={parent} onClick={showCateg}>
        <div className={child}>
          Categories Management
          <img className={imgarrow} src={arrow} alt="" />
        </div>
        <div className={opencateg ? childNew2 : disapper}>
          <Link to="/">Create New Category</Link>
          <Link to="/">Get All Categories</Link>
          <Link to="/">Get Category By Id</Link>
          <Link to="/">Update Category</Link>
          <Link to="/">delete Category</Link>
        </div>
      </div>

      <div className={parent} onClick={showBrand}>
        <div className={child}>
          Brands Management <img className={imgarrow} src={arrow} alt="" />
        </div>
        <div className={openbrand ? childNew3 : disapper}>
          <Link to="/">Create New Brand</Link>
          <Link to="/">Get All Brands</Link>
          <Link to="/">Get Brand By Id</Link>
          <Link to="/">Update Brand</Link>
          <Link to="/">delete Brand</Link>
        </div>
      </div>

      <div className={parent} onClick={showUser}>
        <div className={child}>
          Users Management
          <img className={imgarrow} src={arrow} alt="" />
        </div>
        <div className={openuser ? childNew4 : disapper}>
          <Link to="/">Get All Users</Link>
          <Link to="/">Get User By Id</Link>
          <Link to="/">Update User</Link>
          <Link to="/">delete User</Link>
        </div>
      </div>

      <div className={parent} onClick={showCart}>
        <div className={child}>
          Cart Management
          <img className={imgarrow} src={arrow} alt="" />
        </div>
        <div className={opencart ? childNew5 : disapper}>
          <Link to="/">Get Cart</Link>
        </div>
      </div>

      <div className={parent} onClick={showHome}>
        <div className={child}>
          Home Management
          <img className={imgarrow} src={arrow} alt="" />
        </div>
        <div className={openhome ? childNew6 : disapper}>
          <Link to="/">slide</Link>
        </div>
      </div>
    </div>
  );
};

export default LeftBoard;

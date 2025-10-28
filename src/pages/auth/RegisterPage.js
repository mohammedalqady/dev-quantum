import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { REGISTER } from "../../api/BaseURL";
import axiosInstance from "../../context/axiosInstance";
import { Link } from "react-router-dom";
import mainlogo from "../../assets/icon.png";
import { Container } from "react-bootstrap";

import styles from "../../styles/registerpage.module.css";
const {
  mainCont,
  registCont,
  icon,
  title,
  formCont,
  nameinput,
  emailinput,
  emailerr,
  passinput,
  sendbutton,
  plink,
  login,
} = styles;

const RegisterPage = () => {
  const navigate = useNavigate();

  const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [emailError, setEmailError] = useState(""); // State for email validation error

  const handleChangeForm = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    // Validate email on change
    if (name === "email") {
      if (!EMAIL_REGEX.test(value)) {
        setEmailError("Please enter a valid email address");
      } else {
        setEmailError("");
      }
    }
  };

  async function handleSubmit(e) {
    e.preventDefault();

    // Validate email before submission
    if (!EMAIL_REGEX.test(form.email)) {
      setEmailError("Please enter a valid email address");
      return;
    }

    try {
      await axiosInstance.post(`/api/users/${REGISTER}`, form);
      setForm({
        name: "",
        email: "",
        password: "",
      });
      setEmailError(""); // Clear error on success
      navigate("/login"); // Redirect to login page after success
    } catch (err) {
      console.log(err);
      // Optionally handle server-side errors (e.g., email already exists)
      setEmailError(err.response?.data?.message || "Registration failed");
    }
  }

  return (
    <Container className={mainCont}>
      <div className={registCont}>
        <Link to="/">
          <img className={icon} src={mainlogo} alt="home" />
        </Link>
        <h2 className={title}>Register</h2>
        <form className={formCont} onSubmit={handleSubmit}>
          <input
            className={nameinput}
            type="text"
            name="name"
            id="name"
            value={form.name}
            onChange={handleChangeForm}
            placeholder="  name"
            required
          />
          <div>
            <input
              className={emailinput}
              type="email"
              name="email"
              id="email"
              value={form.email}
              onChange={handleChangeForm}
              placeholder="  email"
              required
            />
            {emailError && <p className={emailerr}>{emailError}</p>}
          </div>
          <input
            className={passinput}
            type="password"
            name="password"
            id="password"
            value={form.password}
            onChange={handleChangeForm}
            placeholder="  password"
            required
          />
          <button className={sendbutton} disabled={!!emailError}>
            Register
          </button>
        </form>
        <p className={plink}>i have an account</p>
        <div>
          <Link to="/login" className={login}>
            login
          </Link>
        </div>
      </div>
    </Container>
  );
};

export default RegisterPage;

///////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////
// const USER_REGEX = /^[a-zA-Z][a-zA-Z0-9-_]{3,29}$/;
// const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+.[a-zA-Z]{2,}$/;
// const PWD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%]).{8,24}$/;

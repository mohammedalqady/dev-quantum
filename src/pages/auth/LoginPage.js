import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux"; // Import useDispatch
import { setAuth } from "../../store/Slice/AuthSlice";
import { LOGIN } from "../../api/BaseURL";
import axiosInstance from "../../context/axiosInstance";
import { Link } from "react-router-dom";
import mainlogo from "../../assets/icon.png";
import { Container } from "react-bootstrap";
import styles from "../../styles/loginPage.module.css";

const {
  mainCont,
  loginCont,
  icon,
  title,
  formCont,
  emailinput,
  emailerr,
  passinput,
  sendbutton,
  plink,
  register,
} = styles;

const LoginPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch(); // Initialize useDispatch
  const { auth, isRefreshing, error } = useSelector((state) => state.auth);

  const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [emailError, setEmailError] = useState("");
  const [loginError, setLoginError] = useState("");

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
      let response = await axiosInstance.post(`/api/users/${LOGIN}`, form);
      const { accessToken, name, email } = response.data.user;
      // Dispatch to Redux auth slice
      dispatch(setAuth({ accessToken, name, email }));

      setForm({
        email: "",
        password: "",
      });
      setEmailError("");
      setLoginError("");

      navigate("/dashboard"); // Redirect to dashboard
      // cookie.set(
      //   // "Bearer",
      //   // "refreshToken",
      //   "accessToken",
      //   accessToken,
      //   {
      //     // httpOnly: true,
      //     // secure: true,
      //     // sameSite: "strict",
      //     maxAge: 10 * 60 * 1000,
      //   }
      // );
    } catch (err) {
      console.log(err);
      setLoginError(err.response?.data?.message || "Login failed");
    }
  }

  return (
    <Container className={mainCont}>
      <div className={loginCont}>
        <Link to="/">
          <img className={icon} src={mainlogo} alt="home" />
        </Link>
        <h2 className={title}>Login</h2>
        <form className={formCont} onSubmit={handleSubmit}>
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
          {loginError && <p className={emailerr}>{loginError}</p>}
          <button
            className={sendbutton}
            disabled={!!emailError || isRefreshing}
          >
            Login
          </button>
        </form>
        <p className={plink}>Don't have an account?</p>
        <div>
          <Link to="/register" className={register}>
            Register
          </Link>
        </div>
      </div>
    </Container>
  );
};

export default LoginPage;

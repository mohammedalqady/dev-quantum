import axios from "axios";
import { useSelector } from "react-redux";
import store from "../store/index"; // Import your Redux store
import { setAuth, clearAuth } from "../store/Slice/AuthSlice";
import { baseURL } from "../api/BaseURL";

const axiosInstance = axios.create({
  baseURL,
  withCredentials: true, // Include cookies for refresh token
});

export default axiosInstance;


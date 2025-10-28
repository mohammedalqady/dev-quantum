

import { useEffect } from "react";
import { REFRESH } from "../api/BaseURL";
import { useDispatch, useSelector } from "react-redux";
import { setAuth } from "../store/Slice/AuthSlice";
import axiosInstance from "./axiosInstance";

const AuthProvider = ({ children }) => {
  const dispatch = useDispatch();

  const auth = useSelector((state) => state.auth.auth);

  useEffect(() => {
    if (!auth.accessToken) return;
    const initialRefreshToken = async () => {
      try {
        console.log(
          "Sending refresh request with config:",
          axiosInstance.defaults
        );
        const response = await axiosInstance.post(`/api/users/${REFRESH}`);
        if (response) {
          const { accessToken, name, email } = response.data.user;
          dispatch(setAuth({ accessToken, name, email }));
        } else {
          return;
        }
      } catch (err) {
        console.error(
          "Auto-refresh failed:",
          err.response?.data || err.message
        );
      }
    };
    // const initialRefreshToken = async () => {
    //   try {
    //     const response = await axiosInstance.post(`/api/users/${REFRESH}`);
    //     console.log(response);
    //     // const response = await axios.post("/api/users/refresh", {});
    //     const { accessToken, name, email } = response.data.user;
    //     // Dispatch to Redux auth slice
    //     dispatch(setAuth({ accessToken, name, email }));
    //   } catch (err) {
    //     console.error("Auto-refresh failed:", err.response?.data);
    //   }
    // };

    initialRefreshToken();
  }, [auth.accessToken, dispatch]);
  // }, []);
  // }, [auth.accessToken]);

  return children;
};

export default AuthProvider;

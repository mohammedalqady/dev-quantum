import React, { useLayoutEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { REFRESH } from "../api/BaseURL";
import axiosInstance from "../context/axiosInstance";
import { setAuth, clearAuth } from "../store/Slice/AuthSlice";

const InterceptorsProvider = ({ children }) => {
  const dispatch = useDispatch();
  const auth = useSelector((state) => state.auth.auth);

  useLayoutEffect(() => {
    const responseInterceptor = axiosInstance.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config;

        if (
          error.response?.status === 401 &&
          !originalRequest._retry &&
          !originalRequest.url.includes(REFRESH)
        ) {
          originalRequest._retry = true;

          try {
            // CRITICAL: Remove old token
            delete axiosInstance.defaults.headers.common["Authorization"];

            const res = await axiosInstance.post(`/api/users/${REFRESH}`);
            const { accessToken } = res.data.user;

            dispatch(setAuth({ accessToken }));

            // Restore for retry + future
            axiosInstance.defaults.headers.common[
              "Authorization"
            ] = `Bearer ${accessToken}`;
            originalRequest.headers.Authorization = `Bearer ${accessToken}`;

            return axiosInstance(originalRequest);
          } catch (refreshError) {
            dispatch(clearAuth());
            delete axiosInstance.defaults.headers.common["Authorization"];
            return Promise.reject(refreshError);
          }
        }
        return Promise.reject(error);
      }
    );

    return () => {
      axiosInstance.interceptors.response.eject(responseInterceptor);
    };
  }, [auth.accessToken, dispatch]);

  return children;
};

export default InterceptorsProvider;

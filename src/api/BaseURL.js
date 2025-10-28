// export const Base = {baseURL: "http://192.168.1.32:3300"};
// export const baseURL = "http://192.168.1.32:3300";
export const baseURL = "http://localhost:3300";
export const REGISTER = "register";
export const LOGIN = "login";
export const REFRESH = "refresh";

// axiosInstance.interceptors.response.use(
//   (response) => response,
//   async (error) => {
//     const originalRequest = error.config;
//     if (error.response?.status === 401 && !originalRequest._retry) {
//       originalRequest._retry = true; // Prevent infinite loops
//       try {
//         const response = await axiosInstance.post(`/api/users/${REFRESH}`);
//         const { accessToken, name, email } = response.data.user;
//         store.dispatch(setAuth({ accessToken, name, email }));
//         originalRequest.headers["Authorization"] = `Bearer ${accessToken}`;
//         return axiosInstance(originalRequest); // Retry the original request
//       } catch (refreshError) {
//         console.error("Refresh token failed:", refreshError.response?.data);
//         store.dispatch(clearAuth()); // Clear auth state on failure
//         return Promise.reject(refreshError);
//       }
//     }
//     return Promise.reject(error);
//   }
// );

////////////////////////////////////////////////////////////
// import axios from "axios";
// // import store from "../store/Slice/AuthSlice"
// import { useSelector } from "react-redux";
// const axiosInstance = axios.create({
//   baseURL: "http://192.168.1.26:3300",
//   withCredentials: true, // Important for cookies!
// }); // Add interceptor to include accessToken in Authorization header
// axiosInstance.interceptors.request.use(
//   (config) => {
//     const { auth } = useSelector((state) => state.auth);
//     const accessToken = auth?.accessToken;
//     if (accessToken) {
//       config.headers.Authorization = `Bearer ${accessToken}`;
//     }
//     return config;
//   },
//   (error) => Promise.reject(error)
// );
// export default axiosInstance;
// export const REGISTER = "register";
// export const LOGIN = "login";
// export const REFRESH = "refresh";
///////////////////////////////////////////////////////////////////////////
// // Add interceptor to include accessToken in Authorization header
// axiosInstance.interceptors.request.use(
//   (config) => {
//     const { auth } = useSelector((state) => state.auth);
//     const accessToken = auth?.accessToken;

//     if (accessToken) {
//       config.headers.Authorization = `accessToken ${accessToken}`;
//     }
//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// import axios from "axios";
// import { useSelector } from "react-redux";

// axios.defaults.withCredentials = true;

// const baseUrl = axios.create({ baseURL: "http://127.0.0.1:3300" })

// export default baseUrl

// export const baseURL = "http://10.40.69.206:3300";
// export const baseURL = "http://10.95.23.206:3300";
// export const baseURL = "http://127.0.0.1:3300";
// export const baseURL = "http://192.168.1.5:3300";
// export const baseURL = "http://192.168.1.6:3300";
// export const baseURL = "http://192.168.1.7:3300";
// export const baseURL = "http://192.168.1.8:3300";
// export const baseURL = "http://192.168.1.9:3300";
// export const baseURL = "http://192.168.1.10:3300";
// export const baseURL = "http://192.168.1.12:3300";
// export const baseURL = "http://192.168.1.13:3300";
// export const baseURL = "http://192.168.1.14:3300";
// export const baseURL = "http://192.168.1.15:3300";
// export const baseURL = "http://192.168.1.16:3300";
// export const baseURL = "http://192.168.1.18:3300";
// export const baseURL = "http://192.168.29.20:3300";

// cmd -> ipconfig

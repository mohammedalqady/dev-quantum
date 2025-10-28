import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import { jwtDecode } from "jwt-decode"; // Import jwt-decode library

const RequireAuth = () => {
  const { auth } = useSelector((state) => state.auth);
  // console.log("Auth State:", auth);

  if (auth.accessToken) {
    try {
      // Decode the JWT to extract user information
      const decodedToken = jwtDecode(auth.accessToken);

      // Check if the user is an admin (adjust based on your token's payload structure)
      if (decodedToken.role === "admin" || decodedToken.isAdmin) {
        // if (decodedToken.role === "admin") {
        return <Outlet />;
      } else {
        return <Navigate to="/" />;
      }
    } catch (error) {
      console.error("Error decoding JWT:", error);
      return <Navigate to="/" />;
    }
  }

  // If no accessToken, redirect to "/"
  return <Navigate to="/" />;
};

export default RequireAuth;

///////////////////////////////////////////////////////////////////////////

// // RequireAuth.js (updated)
// import React, { useEffect } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import { Navigate, Outlet, useLocation } from "react-router-dom";
// import { refreshAccessToken } from "../auth/AuthApi";
// import {
//   setAuth,
//   clearAuth,
//   setRefreshing,
//   setError,
// } from "../../store/Slice/AuthSlice";

// const RequireAuth = () => {
//   const dispatch = useDispatch();
//   const location = useLocation();
//   const { auth, isRefreshing } = useSelector((state) => state.auth);

//   useEffect(() => {
//     let refreshInterval;

//     const attemptTokenRefresh = async () => {
//       if (!isRefreshing) {
//         dispatch(setRefreshing(true));
//         try {
//           const response = await refreshAccessToken();
//           dispatch(
//             setAuth({
//               accessToken: response.user.accessToken,
//               name: response.user.name,
//               email: response.user.email,
//             })
//           );
//         } catch (error) {
//           dispatch(setError(error.message));
//           dispatch(clearAuth());
//         } finally {
//           dispatch(setRefreshing(false));
//         }
//       }
//     };

//     // Set up periodic token refresh (e.g., every 10 minutes)
//     if (auth.accessToken) {
//       refreshInterval = setInterval(attemptTokenRefresh, 10 * 60 * 1000);
//     }

//     // Initial token refresh attempt if token might be expired
//     attemptTokenRefresh();

//     return () => clearInterval(refreshInterval);
//   }, [dispatch, auth.accessToken, isRefreshing]);

//   // If refreshing, show loading state
//   if (isRefreshing) {
//     return <div>Loading...</div>;
//   }

//   // Redirect to login if no access token
//   if (!auth.accessToken) {
//     return <Navigate to="/" state={{ from: location }} replace />;
//   }

//   return <Outlet />;
// };

// export default RequireAuth;

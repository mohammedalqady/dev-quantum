// import axios from "axios";
// import { baseURL } from "../../api/BaseURL";

// export const refreshAccessToken = async () => {
//   try {
//     const response = await axios.post(
//       `${baseURL}/api/users/refresh`,
//       {},
//       { withCredentials: true } // Important: sends refreshToken cookie
//     );
//     return response.data;
//   } catch (error) {
//     throw new Error(error.response?.data?.message || "Token refresh failed");
//   }
// };

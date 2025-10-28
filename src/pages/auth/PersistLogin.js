// import React, { useContext } from "react";
// import { User } from "../../context/UserContext";
// import axios from "axios";
// import { baseURL } from "../../api/BaseURL";

// const PersistLogin = () => {
//   const accesstoken = useContext(User);
//   const refrechToken = accesstoken.auth.accesstoken; // ??
//   // console.log(accesstoken)

//   async function refresh() {
//     try {
//       await axios.post({ baseURL }, null, {
//         headers: {
//           Accept: "application/json",
//           Authorization: "Bearer" + accesstoken,
//         },
//       });
//     } catch (err) {}
//   }

//   return <div></div>;
// };

// export default PersistLogin;

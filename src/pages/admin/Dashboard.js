import React from "react";
import mainlogo from "../../assets/icon.png";

import LeftBoard from "../../components/admin/LeftBoard";

import styles from "../../styles/dashboard.module.css";
import { useDispatch, useSelector } from "react-redux";
import { setAuth } from "../../store/Slice/AuthSlice";
const { mainCont, tit, cont, left, right, icon } = styles;

const Dashboard = () => {
  const dispatch = useDispatch();

  // async function refresh() {
  //   try {
  //     // cookie.set("refreshToken", refreshToken,
  //     //   //  { httpOnly: true }
  //     //   );

  //     const response = await axios.post(
  //       `${baseURL}/api/users/${REFRESH}`,
  //       null,
  //       {
  //         headers: {
  //           // Authorization: "refreshToken " + accessToken,
  //           Authorization: `Bearer ${accessToken}`,
  //         },
  //         // refreshToken: accessToken,
  //       },
  //       {
  //         withCredentials: true, // Send cookies with the request
  //       }
  //     );
  //     console.log(response);
  //     // const { accessToken, name, email } = response.data.user;
  //     const accessToken = response.data.user.accessToken;
  //     // console.log("New Access Token:", accessToken);
  //     // Update Redux with the new access token and user details
  //     // dispatch(setAuth({ accessToken, name, email }));
  //     // dispatch(setAuth({ accessToken }));
  //     // console.log("update Token in redux:", accessToken);
  //   } catch (err) {
  //     console.error("Refresh Token Error:", err.response?.data || err.message);
  //   }
  // }
  return (
    <div className={mainCont}>
      <h2 className={tit}>Admin Dashboard</h2>
      <div className={cont}>
        <div className={left}>
          <LeftBoard />
        </div>
        <div className={right}>
          <img className={icon} src={mainlogo} alt="" />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

// الطريقة الاولى :
// LocalStorage وهي اسوء طريقة وجدا سيئة ومش امنة
// الطريقة التانية :
// Cookies
// هي الطريقة امنة اكتر من اللوكال ستورج وبنفس الوقت عادي بصير عليها هجمات وبيقدر يوصلو للتوكن  ( هي الطريقة مشروحة بالمشروع الرابع اكتر)
// الطريقة الثالثة :
// ال ReactContext بدون استعمال Cookies
// هي شبه شرحتها وهي افضل طريقة
// ماحدا بيقدر يوصل للتوكن وصعب جدا جدا حدا يوصللها

// ايش تستعمل ؟
// اذا الموقع مافيه دفع وعمليات بسيطة وتدريب فقط ( ال Cookies )
// اذا الموقع فيه امان عالي ومن هالامور استعمل React Context

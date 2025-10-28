import React, { useState } from "react";

const GetAllUsers = () => {
  const [users, setUsers] = useState([]);

  axios.get(`${baseURL}/api/users`, form, {
    headers: {
      Accept: "application/json",
      Authorization: "Bearer",
    },
  });

  return <div></div>;
};

export default GetAllUsers;

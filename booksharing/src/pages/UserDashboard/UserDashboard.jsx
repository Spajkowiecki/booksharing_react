import React, { useContext } from "react";
import { CurrentUserContext } from "../../context/AuthContext";

const UserDashboard = () => {
  const { user } = useContext(CurrentUserContext);

  return (
    <div>
      ZALOGOWANO! {user.username} {user.email}
    </div>
  );
};

export default UserDashboard;

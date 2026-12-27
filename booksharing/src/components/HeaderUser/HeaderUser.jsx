import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import Navigation from "../Navigation/Navigation";
import Logotype from "../Logotype/Logotype";
import Icon from "../Icon/Icon";
import styles from "./HeaderUser.module.scss";
import { CurrentUserContext } from "../../context/AuthContext";

const HeaderUser = () => {
  const { user, logout } = useContext(CurrentUserContext);
  let navigate = useNavigate();

  //inicjaly do awatara np. BookLover23 -> BO
  const initials = user.username.slice(0, 2).toUpperCase();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <div className={styles.userHeader}>
      <Logotype />

      <Navigation vertical />

      <div className={styles.account}>
        <div className={styles.userCard}>
          <span className={styles.avatar}>{initials}</span>
          <div className={styles.userInfo}>
            <span className={styles.username}>{user.username}</span>
            <span className={styles.email}>{user.email}</span>
          </div>
        </div>

        <button type="button" className={styles.logout} onClick={handleLogout}>
          <Icon
            iconName="lock"
            options={{ fill: "currentColor", stroke: "none" }}
          />
          Wyloguj się
        </button>
      </div>
    </div>
  );
};

export default HeaderUser;

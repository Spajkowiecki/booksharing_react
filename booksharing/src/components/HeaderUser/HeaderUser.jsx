import React from "react";
import Navigation from "../Navigation/Navigation";
import styles from "./HeaderUser.module.scss";

const HeaderUser = () => {
  return <Navigation className={styles.navigationDisplay} isLoggedIn={true} />;
};

export default HeaderUser;

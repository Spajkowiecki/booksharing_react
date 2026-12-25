import React from "react";
import Navigation from "../Navigation/Navigation";
import styles from "./HeaderUser.module.scss";
import Logotype from "../Logotype/Logotype";

const HeaderUser = () => {
  return (
    <div className={styles.userHeader}>
      <Logotype />
      <Navigation vertical />
      Zalogowany!
    </div>
  );
};

export default HeaderUser;

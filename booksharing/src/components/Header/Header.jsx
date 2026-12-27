import React, { useContext } from "react";
import styles from "./Header.module.scss";
import HeaderPublic from "../HeaderPublic/HeaderPublic";
import HeaderUser from "../HeaderUser/HeaderUser";
import { CurrentUserContext } from "../../context/AuthContext";

/* Header: dla niezalogowanego pasek u gory, dla zalogowanego pasek boczny */
function Header() {
  const { user } = useContext(CurrentUserContext);

  return (
    <header className={user ? styles.sidebar : styles.header}>
      {user ? <HeaderUser /> : <HeaderPublic />}
    </header>
  );
}

export default Header;

import React, { useContext, useState } from "react";
import styles from "./Header.module.scss";
import HeaderPublic from "../HeaderPublic/HeaderPublic";
import HeaderUser from "../HeaderUser/HeaderUser";
import Logotype from "../Logotype/Logotype";
import { Link, NavLink } from "react-router-dom";
import Navigation from "../Navigation/Navigation";
import ButtonLink from "../ButtonLink/ButtonLink";
import { CurrentUserContext } from "../../context/AuthContext";

/* Header component */
function Header() {
  const { user } = useContext(CurrentUserContext);

  const [isLoggedIn, setIsLoggedIn] = useState(false); // State to track if the user is logged in

  /* Render Header component */
  return (
    <header className={user ? styles.sidebar : styles.header}>
      {/* <NavLink to="/">
        <Logotype />
      </NavLink>
      {isLoggedIn ? <HeaderUser /> : <HeaderPublic />}
      <div className={styles.account}>
        <Link className={styles.loginLink} to="/login">
          LOGIN
        </Link>
      </div> */}
      {user ? <HeaderUser /> : <HeaderPublic />}
    </header>
  );
}

/* Export Header component */
export default Header;

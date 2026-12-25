import React, { useContext } from "react";
import Navigation from "../Navigation/Navigation";
import Logotype from "../Logotype/Logotype";
import ButtonLink from "../ButtonLink/ButtonLink";
import styles from "./HeaderPublic.module.scss";
import { AuthorizationContext } from "../../context/ProcesContext";

const HeaderPublic = () => {
  const { setProcess } = useContext(AuthorizationContext);

  return (
    <div className={styles.headerPublic}>
      <Logotype />
      <Navigation />
      <div className={styles.userActions}>
        <ButtonLink
          onClick={() => {
            setProcess(true);
          }}
          to="/login"
          variant="outlined"
        >
          Zaloguj się
        </ButtonLink>
        <ButtonLink
          to="/login"
          variant="full"
          onClick={() => setProcess(false)}
        >
          Załóż konto
        </ButtonLink>
      </div>
    </div>
  );
};

export default HeaderPublic;

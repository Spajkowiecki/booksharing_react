import React, { useContext } from "react";
import styles from "./Authorization.module.scss";
import Login from "../Login/Login";
import Register from "../Register/Register";
import { AuthorizationContext } from "../../context/ProcesContext";

const Authorization = () => {
  const { process, setProcess } = useContext(AuthorizationContext);

  return (
    <div className={styles.background}>
      <div className={styles.card}>
        {process ? (
          <>
            <Login />
            <p className={styles.switchText}>
              Nie masz jeszcze konta?{" "}
              <button
                type="button"
                className={styles.switchButton}
                onClick={() => setProcess(false)}
              >
                Załóż konto
              </button>
            </p>
          </>
        ) : (
          <>
            <Register />
            <p className={styles.switchText}>
              Masz już konto?{" "}
              <button
                type="button"
                className={styles.switchButton}
                onClick={() => setProcess(true)}
              >
                Zaloguj się
              </button>
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default Authorization;

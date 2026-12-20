import React, { useContext, useState } from "react";
import styles from "./Authorization.module.scss";
import Login from "../Login/Login";
import Register from "../Register/Register";
import { AuthorizationContext } from "../../context/ProcesContext";

const Authorization = () => {
  const { process, setProcess } = useContext(AuthorizationContext);

  return (
    <div className={styles.background}>
      <div className={styles.content}>
        {process ? (
          <div>
            <Login />
            <button
              className={styles.switchButton}
              onClick={() => {
                setProcess((prev) => !prev);
              }}
            >
              Create Account
            </button>
          </div>
        ) : (
          <div>
            <Register />
            <button
              className={styles.switchButton}
              onClick={() => {
                setProcess((prev) => !prev);
              }}
            >
              Login to
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Authorization;

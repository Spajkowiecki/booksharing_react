import React, { useState } from "react";
import styles from "./Authorization.module.scss";
import Login from "../Login/Login";
import Register from "../Register/Register";

const Authorization = () => {
  const [process, setProcess] = useState(true);

  return (
    <div className={styles.background}>
      <div className={styles.content}>
        {process ? (
          <div>
            <Login />
            <button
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

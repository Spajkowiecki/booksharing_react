import React from "react";
import styles from "./Register.module.scss";

const Register = () => {
  return (
    <div className={styles.container}>
      <h2>CREATE ACCOUNT</h2>
      <form className={styles.form} method="POST">
        <label for="username">
          Username
          <input type="text" name="username" id="username" />
        </label>
        <label for="email">
          E-mail
          <input type="email" name="email" id="email" />
        </label>
        <label for="password">
          Password
          <input type="password" name="password" id="password" />
        </label>
        <button type="submit">Create account</button>
      </form>
    </div>
  );
};

export default Register;

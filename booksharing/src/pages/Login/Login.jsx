import React, { useContext, useState } from "react";
import styles from "./Login.module.scss";
import { useNavigate } from "react-router";
import { CurrentUserContext } from "../../context/AuthContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  let navigate = useNavigate();

  const { login } = useContext(CurrentUserContext);

  const handleLogin = async (event) => {
    event.preventDefault();

    const result = await login(email, password);
    if (result.response === true) {
      navigate("/dashboard");
    }
  };

  return (
    <div className={styles.container}>
      <h2>LOGIN TO YOUR ACCOUNT</h2>
      <form
        onSubmit={handleLogin}
        className={styles.form}
        id="form"
        method="POST"
      >
        <label htmlFor="email">
          Adres e-mail
          <input
            onChange={(e) => {
              setEmail(e.target.value);
            }}
            type="email"
            name="email"
            id="email"
          />
        </label>
        <label htmlFor="email">
          Password
          <input
            onChange={(e) => {
              setPassword(e.target.value);
            }}
            type="password"
            name="password"
            id="password"
          />
        </label>
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;

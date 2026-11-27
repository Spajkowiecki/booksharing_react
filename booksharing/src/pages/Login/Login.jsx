import React, { useState } from "react";
import styles from "./Login.module.scss";
import { useNavigate } from "react-router";

const Login = () => {
  const [data, setData] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  let navigate = useNavigate();
  const handleLogin = async (event) => {
    event.preventDefault();
    const response = await fetch("http://localhost:3000/api/users/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    const result = await response.json();
    setData(result);

    console.log(result);
    console.log(response);

    if (result.response === true && response.status === 200) {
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

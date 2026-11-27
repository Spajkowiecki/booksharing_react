import React, { useState } from "react";
import styles from "./Register.module.scss";

const Register = () => {
  const [data, setData] = useState(null);

  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    const response = await fetch("http://localhost:3000/api/users/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, email, password }),
    });

    const result = await response.json();
    setData(result);
  };

  return (
    <div className={styles.container}>
      <h2>CREATE ACCOUNT</h2>
      <form onSubmit={handleRegister} className={styles.form} method="POST">
        <label for="username">
          Username
          <input
            onChange={(e) => setUsername(e.target.value)}
            type="text"
            name="username"
            id="username"
          />
        </label>
        <label for="email">
          E-mail
          <input
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            name="email"
            id="email"
          />
        </label>
        <label for="password">
          Password
          <input
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            name="password"
            id="password"
          />
        </label>
        <button type="submit">Create account</button>
      </form>
    </div>
  );
};

export default Register;

import React, { useContext, useState } from "react";
import { useNavigate } from "react-router";
import styles from "../Authorization/AuthForm.module.scss";
import { CurrentUserContext } from "../../context/AuthContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSending, setIsSending] = useState(false);

  let navigate = useNavigate();
  const { login } = useContext(CurrentUserContext);

  const handleLogin = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setIsSending(true);

    try {
      const result = await login(email, password);

      if (result.response === true) {
        navigate("/dashboard");
        return;
      }

      //zle dane logowania
      if (result.error === "INVALID_CREDENTIALS") {
        setErrorMessage("Nieprawidłowy e-mail lub hasło.");
      } else {
        setErrorMessage("Coś poszło nie tak. Spróbuj ponownie później.");
      }
    } catch (error) {
      //backend wylaczony albo brak internetu
      console.log("[LOGIN ERROR]", error.message);
      setErrorMessage("Brak połączenia z serwerem.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div>
      <div className={styles.header}>
        <h1 className={styles.title}>Zaloguj się</h1>
        <p className={styles.subtitle}>Miło cię znowu widzieć w BookFlow.</p>
      </div>

      <form onSubmit={handleLogin} className={styles.form}>
        {errorMessage && <p className={styles.error}>{errorMessage}</p>}

        <label htmlFor="email" className={styles.label}>
          Adres e-mail
          <input
            className={styles.input}
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            type="email"
            name="email"
            id="email"
            autoComplete="email"
            required
          />
        </label>

        <label htmlFor="password" className={styles.label}>
          Hasło
          <input
            className={styles.input}
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            type="password"
            name="password"
            id="password"
            autoComplete="current-password"
            required
          />
        </label>

        <button type="submit" className={styles.submit} disabled={isSending}>
          {isSending ? "Logowanie..." : "Zaloguj się"}
        </button>
      </form>
    </div>
  );
};

export default Login;

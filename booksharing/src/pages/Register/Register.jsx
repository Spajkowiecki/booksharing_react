import React, { useState } from "react";
import styles from "../Authorization/AuthForm.module.scss";

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState([]);
  const [successMessage, setSuccessMessage] = useState("");
  const [isSending, setIsSending] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setErrors([]);
    setSuccessMessage("");
    setIsSending(true);

    try {
      const response = await fetch("http://localhost:3000/api/users/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, email, password }),
      });

      const result = await response.json();
      console.log("[REGISTER]", result);

      if (result.response === true) {
        setSuccessMessage(
          "Konto zostało utworzone! Możesz się teraz zalogować.",
        );
        setUsername("");
        setEmail("");
        setPassword("");
        return;
      }

      //backend czasem zwraca errors jako tablice, a czasem jako zwykly tekst
      if (Array.isArray(result.errors)) {
        setErrors(result.errors);
      } else if (result.errors) {
        setErrors([result.errors]);
      } else {
        setErrors(["Coś poszło nie tak. Spróbuj ponownie."]);
      }
    } catch (error) {
      console.log("[REGISTER ERROR]", error.message);
      setErrors(["Brak połączenia z serwerem."]);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div>
      <div className={styles.header}>
        <h1 className={styles.title}>Załóż konto</h1>
        <p className={styles.subtitle}>
          Dołącz do BookFlow i zacznij dzielić się książkami.
        </p>
      </div>

      <form onSubmit={handleRegister} className={styles.form}>
        {successMessage && <p className={styles.success}>{successMessage}</p>}

        {errors.length > 0 && (
          <div className={styles.error}>
            <ul>
              {errors.map((error) => (
                <li key={error}>{error}</li>
              ))}
            </ul>
          </div>
        )}

        <label htmlFor="username" className={styles.label}>
          Nazwa użytkownika
          <input
            className={styles.input}
            onChange={(e) => setUsername(e.target.value)}
            value={username}
            type="text"
            name="username"
            id="username"
            autoComplete="username"
            required
          />
        </label>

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
            autoComplete="new-password"
            required
          />
          <span className={styles.hint}>
            Min. 8 znaków, mała i wielka litera, cyfra oraz znak specjalny.
          </span>
        </label>

        <button type="submit" className={styles.submit} disabled={isSending}>
          {isSending ? "Tworzenie konta..." : "Załóż konto"}
        </button>
      </form>
    </div>
  );
};

export default Register;

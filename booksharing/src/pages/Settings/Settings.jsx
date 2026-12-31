import React, { useContext, useState } from "react";
import styles from "./Settings.module.scss";
import { CurrentUserContext } from "../../context/AuthContext";

//USTAWIENIA - na razie tylko miasto
//TODO: zmiana hasla + usuniecie konta (sobota)
function Settings() {
  const { user, updateCurrentUser } = useContext(CurrentUserContext);

  //startuje od miasta ktore user juz ma (albo pusto)
  const [city, setCity] = useState(user.city ? user.city : "");
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSending, setIsSending] = useState(false);

  //ZAPIS MIASTA - PUT /api/users/me/city
  const handleCitySubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setErrorMessage("");
    setIsSending(true);

    try {
      const response = await fetch("http://localhost:3000/api/users/me/city", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ city: city }),
      });
      const result = await response.json();
      console.log("[SAVE CITY]", result);

      if (result.response === true) {
        //podmieniam usera w context, zeby wszedzie bylo nowe miasto bez /me
        updateCurrentUser(result.user);
        setMessage(result.user.city ? "Miasto zapisane." : "Miasto usunięte.");
      } else {
        setErrorMessage(result.errors[0]);
      }
    } catch (error) {
      console.log("[SAVE CITY ERROR]", error.message);
      setErrorMessage("Brak połączenia z serwerem.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Ustawienia</h1>
        <p className={styles.subtitle}>
          Zalogowano jako {user.username} ({user.email})
        </p>
      </div>

      <section className={styles.card}>
        <h2 className={styles.cardTitle}>Miasto</h2>
        <p className={styles.cardText}>
          Miasto widać przy twoich książkach, żeby inni wiedzieli, gdzie można
          je odebrać. Nie podawaj adresu, miejsce przekazania ustalicie w
          wiadomościach.
        </p>

        <form onSubmit={handleCitySubmit} className={styles.form}>
          <label htmlFor="city" className={styles.srOnly}>
            Miasto
          </label>
          <input
            id="city"
            type="text"
            className={styles.input}
            placeholder="np. Jarocin"
            maxLength="100"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button type="submit" className={styles.button} disabled={isSending}>
            {isSending ? "Zapisuję..." : "Zapisz"}
          </button>
        </form>

        {message && <p className={styles.success}>{message}</p>}
        {errorMessage && <p className={styles.error}>{errorMessage}</p>}
      </section>
    </div>
  );
}

export default Settings;

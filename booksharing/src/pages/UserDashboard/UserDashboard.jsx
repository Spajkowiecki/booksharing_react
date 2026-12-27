import React, { useContext } from "react";
import { Link } from "react-router-dom";
import styles from "./UserDashboard.module.scss";
import { CurrentUserContext } from "../../context/AuthContext";
import ButtonLink from "../../components/ButtonLink/ButtonLink";
import Icon from "../../components/Icon/Icon";

const UserDashboard = () => {
  const { user } = useContext(CurrentUserContext);

  return (
    <div className={styles.dashboard}>
      {/* gorna czesc: powitanie i przycisk */}
      <div className={styles.top}>
        <div className={styles.welcome}>
          <h1 className={styles.title}>Cześć, {user.username}</h1>
          <p className={styles.subtitle}>
            Tu znajdziesz swoje książki i prośby od innych czytelników.
          </p>
        </div>

        <ButtonLink to="/myBooks" variant="full">
          Dodaj książkę
        </ButtonLink>
      </div>

      {/* kafelki ze skrotami */}
      <div className={styles.tiles}>
        <Link to="/myBooks" className={styles.tile}>
          <span className={styles.tileIcon}>
            <Icon
              iconName="book"
              options={{
                width: 24,
                height: 24,
                fill: "currentColor",
                stroke: "none",
              }}
            />
          </span>
          <h2 className={styles.tileTitle}>Moje książki</h2>
          <p className={styles.tileText}>
            Dodawaj książki i wybieraj, co chcesz z nimi zrobić.
          </p>
        </Link>

        <Link to="/mySharings" className={styles.tile}>
          <span className={styles.tileIcon}>
            <Icon
              iconName="loop2"
              options={{
                width: 24,
                height: 24,
                fill: "currentColor",
                stroke: "none",
              }}
            />
          </span>
          <h2 className={styles.tileTitle}>Moje udostępnienia</h2>
          <p className={styles.tileText}>
            Prośby o twoje książki i książki, które komuś pożyczyłeś.
          </p>
        </Link>

        <Link to="/catalogue" className={styles.tile}>
          <span className={styles.tileIcon}>
            <Icon
              iconName="search"
              options={{
                width: 24,
                height: 24,
                fill: "none",
                stroke: "currentColor",
              }}
            />
          </span>
          <h2 className={styles.tileTitle}>Katalog</h2>
          <p className={styles.tileText}>
            Przeglądaj książki, które udostępniają inni czytelnicy.
          </p>
        </Link>

        <Link to="/settings" className={styles.tile}>
          <span className={styles.tileIcon}>
            <Icon
              iconName="cog"
              options={{
                width: 24,
                height: 24,
                fill: "currentColor",
                stroke: "none",
              }}
            />
          </span>
          <h2 className={styles.tileTitle}>Ustawienia</h2>
          <p className={styles.tileText}>Zmień hasło albo usuń konto.</p>
        </Link>
      </div>
    </div>
  );
};

export default UserDashboard;

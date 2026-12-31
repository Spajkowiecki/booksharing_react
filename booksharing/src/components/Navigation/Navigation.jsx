import { useContext, useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import Icon from "../Icon/Icon";
import styles from "./Navigation.module.scss";
import { CurrentUserContext } from "../../context/AuthContext";
import { socket } from "../../socket";

//ikony z naszego sprite'a: wiekszosc rysujemy wypelnieniem (fill), search obrysem (stroke)
const fillIcon = { fill: "currentColor", stroke: "none" };
const strokeIcon = { fill: "none", stroke: "currentColor" };

//menu dla niezalogowanego
const publicLinks = [
  { to: "/", label: "Strona główna", icon: "home", iconOptions: fillIcon },
  {
    to: "/catalogue",
    label: "Katalog",
    icon: "search",
    iconOptions: strokeIcon,
  },
];

//menu dla zalogowanego (pasek boczny)
const userLinks = [
  { to: "/dashboard", label: "Pulpit", icon: "home", iconOptions: fillIcon },
  {
    to: "/catalogue",
    label: "Katalog",
    icon: "search",
    iconOptions: strokeIcon,
  },
  {
    to: "/myBooks",
    label: "Moje książki",
    icon: "book",
    iconOptions: fillIcon,
  },
  {
    to: "/mySharings",
    label: "Moje udostępnienia",
    icon: "loop2",
    iconOptions: fillIcon,
  },
  { to: "/favorites", label: "Ulubione", icon: "heart", iconOptions: fillIcon },
  { to: "/profile", label: "Profil", icon: "user", iconOptions: fillIcon },
  { to: "/settings", label: "Ustawienia", icon: "cog", iconOptions: fillIcon },
];

const Navigation = ({ vertical }) => {
  const { user } = useContext(CurrentUserContext);
  const location = useLocation();

  //ile prosb o moje ksiazki czeka na odpowiedz - licznik przy "Moje udostepnienia"
  const [pendingCount, setPendingCount] = useState(0);

  //sprawdzam przy kazdej zmianie strony (np. po przyjeciu prosby licznik sie zmniejszy)
  useEffect(() => {
    if (!user) {
      setPendingCount(0);
      return;
    }

    const getPendingCount = async () => {
      try {
        const response = await fetch("/api/requests/incoming/count", {
          credentials: "include",
        });
        const result = await response.json();

        if (result.response === true) {
          setPendingCount(result.count);
        }
      } catch (error) {
        //licznik to tylko dodatek - jak nie dziala to po prostu go nie pokazuje
        console.log("[PENDING COUNT ERROR]", error.message);
      }
    };

    getPendingCount();

    //NA ZYWO: backend daje znac, ze cos sie zmienilo w prosbach -> odswiezam licznik
    socket.on("requests_changed", getPendingCount);

    //sprzatanie - bez tego przy kazdej zmianie strony dokladalby sie kolejny listener
    return () => {
      socket.off("requests_changed", getPendingCount);
    };
  }, [user, location.pathname]);

  //jezeli uzytkownik jest zalogowany to pokazujemy jego menu
  const links = user ? userLinks : publicLinks;

  return (
    <nav className={styles.nav} aria-label="Menu">
      <ul className={`${styles.list} ${vertical ? styles.vertical : ""}`}>
        {links.map((link) => (
          <li key={link.to}>
            <NavLink
              className={({ isActive }) =>
                `${styles.link} ${isActive ? styles.active : ""}`
              }
              to={link.to}
              end
            >
              <Icon options={link.iconOptions} iconName={link.icon} />
              {link.label}
              {link.to === "/mySharings" && pendingCount > 0 && (
                <span
                  className={styles.badge}
                  aria-label={`${pendingCount} nowe prośby`}
                >
                  {pendingCount}
                </span>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navigation;

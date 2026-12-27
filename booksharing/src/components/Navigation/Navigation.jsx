import { useContext } from "react";
import { NavLink } from "react-router-dom";
import Icon from "../Icon/Icon";
import styles from "./Navigation.module.scss";
import { CurrentUserContext } from "../../context/AuthContext";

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
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navigation;

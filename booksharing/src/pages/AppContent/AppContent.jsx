import React, { useContext } from "react";
import styles from "./AppContent.module.scss";
import Header from "../../components/Header/Header";
import { Route, Routes } from "react-router-dom";
import Home from "../Home/Home";
import Catalogue from "../Catalogue/Catalogue";
import MyBooks from "../MyBooks/MyBooks";
import MySharings from "../MySharings/MySharings";
import Favorites from "../Favorites/Favorites";
import Profile from "../Profile/Profile";
import Settings from "../Settings/Settings";
import Contact from "../Contact/Contact";
import About from "../About/About";
import Authorization from "../Authorization/Authorization";
import UserDashboard from "../UserDashboard/UserDashboard";
import { CurrentUserContext } from "../../context/AuthContext";

const AppContent = () => {
  const { user } = useContext(CurrentUserContext);
  return (
    <div className={user ? "" : styles.wrapper}>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalogue" element={<Catalogue />} />
        <Route path="/myBooks" element={<MyBooks />} />
        <Route path="/mySharings" element={<MySharings />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Authorization />} />
        <Route path="/dashboard" element={<UserDashboard />} />
      </Routes>
    </div>
  );
};

export default AppContent;

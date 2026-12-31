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
import BookDetails from "../BookDetails/BookDetails";
import UserLibrary from "../UserLibrary/UserLibrary";
import { CurrentUserContext } from "../../context/AuthContext";
import ProtectedRoute from "../../components/ProtectedRoute/ProtectedRoute";

const AppContent = () => {
  const { user, loading } = useContext(CurrentUserContext);
  if (loading) {
    return <div>Ładowanie...</div>;
  }
  return (
    <div className={user ? styles.userLayout : styles.wrapper}>
      <Header />
      <main className={styles.content}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalogue" element={<Catalogue />} />
          {/* szczegoly ksiazki - PUBLIC, kazdy moze obejrzec */}
          <Route path="/books/:id" element={<BookDetails />} />
          {/* biblioteka usera - PUBLIC */}
          <Route path="/users/:id" element={<UserLibrary />} />
          <Route
            path="/myBooks"
            element={
              <ProtectedRoute>
                <MyBooks />
              </ProtectedRoute>
            }
          />
          <Route
            path="/mySharings"
            element={
              <ProtectedRoute>
                <MySharings />
              </ProtectedRoute>
            }
          />
          <Route
            path="/favorites"
            element={
              <ProtectedRoute>
                <Favorites />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/settings"
            element={
              <ProtectedRoute>
                <Settings />
              </ProtectedRoute>
            }
          />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Authorization />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <UserDashboard />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
    </div>
  );
};

export default AppContent;

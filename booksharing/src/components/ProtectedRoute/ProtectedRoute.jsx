// komponent przyjmuje prop children (to, co owijasz)

// pobierz user z kontekstu (tak jak w Header)

// jeśli brak użytkownika → przekieruj na /login
//   React Router ma do tego komponent <Navigate />
//   (zaimportuj go z react-router-dom; sprawdź w dokumentacji,
//    jaki prop podaje adres docelowy i do czego służy prop replace)

// w przeciwnym razie → zwróć children

import React, { useContext } from "react";
import { CurrentUserContext } from "../../context/AuthContext";
import { Navigate, useNavigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const { user } = useContext(CurrentUserContext);
  let navigate = useNavigate();

  if (!user) {
    return <Navigate to="/login/" replace="" />;
  }

  return children;
};

export default ProtectedRoute;

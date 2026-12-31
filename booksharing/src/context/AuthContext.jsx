import React, { createContext, useEffect, useState } from "react";
import { socket } from "../socket";

export const CurrentUserContext = createContext(null);

const AuthContext = ({ children }) => {
  const [user, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  //sprawdzenie sesji przy starcie aplikacji
  useEffect(() => {
    async function checkSession() {
      try {
        const response = await fetch("/api/users/me", {
          method: "GET",
          credentials: "include",
        });

        const result = await response.json();
        console.log("[SESSION CHECK]", result);

        if (result.response === true && response.status === 200) {
          setCurrentUser(result.user);
        } else {
          setCurrentUser(null);
        }
      } catch (error) {
        console.log("Problem with session: ", error.message);
        setCurrentUser(null);
      } finally {
        setLoading(false);
      }
    }

    checkSession();
  }, []);

  //SOCKET.IO - zalogowany = polaczony, wylogowany = rozlaczony
  //przy zmianie usera (np. przelogowanie) rozlaczam i lacze od nowa, zeby socket mial NOWA sesje
  useEffect(() => {
    if (user) {
      socket.disconnect();
      socket.connect();
    } else {
      socket.disconnect();
    }
  }, [user?.id]);

  //logowanie
  const login = async (email, password) => {
    const response = await fetch("/api/users/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
      credentials: "include",
    });

    const result = await response.json();
    if (result.response === true && response.status === 200) {
      setCurrentUser(result.user);
    }
    return result;
  };

  //wylogowanie - najpierw niszczymy sesje na backendzie, potem czyscimy stan
  const logout = async () => {
    try {
      const response = await fetch("/api/users/logout", {
        method: "POST",
        credentials: "include",
      });

      const result = await response.json();
      console.log("[LOGOUT]", result);
    } catch (error) {
      console.log("Problem with logout: ", error.message);
    } finally {
      //niezaleznie od odpowiedzi uzytkownik ma byc wylogowany na froncie
      setCurrentUser(null);
    }
  };

  return (
    //updateCurrentUser - np. po zmianie miasta w ustawieniach, zeby nie robic znowu /me
    <CurrentUserContext
      value={{
        user,
        login,
        logout,
        loading,
        updateCurrentUser: setCurrentUser,
      }}
    >
      {children}
    </CurrentUserContext>
  );
};

export default AuthContext;

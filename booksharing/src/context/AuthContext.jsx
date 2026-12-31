import React, { createContext, useEffect, useState } from "react";

export const CurrentUserContext = createContext(null);

const AuthContext = ({ children }) => {
  const [user, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  //sprawdzenie sesji przy starcie aplikacji
  useEffect(() => {
    async function checkSession() {
      try {
        const response = await fetch("http://localhost:3000/api/users/me", {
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

  //logowanie
  const login = async (email, password) => {
    const response = await fetch("http://localhost:3000/api/users/login", {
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
      const response = await fetch("http://localhost:3000/api/users/logout", {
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

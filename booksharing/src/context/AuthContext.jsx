import React, { createContext, useEffect, useState } from "react";

export const CurrentUserContext = createContext(null);

const AuthContext = ({ children }) => {
  const [user, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function checkSession() {
      try {
        const response = await fetch("http://localhost:3000/api/users/me", {
          method: "GET",
          credentials: "include",
        });

        const result = await response.json();
        console.log(result);

        if (result.response === true && response.status === 200) {
          setCurrentUser(result.user);
        } else {
          setCurrentUser(null);
        }
      } catch (error) {
        console.log("Problem with session: ", error.message);
      } finally {
        setLoading(false);
      }

      setLoading(false);
    }

    checkSession();
  }, []);

  const login = async (email, password) => {
    // Perform login logic here (e.g., API call)
    // If login is successful, set the current user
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

  const logout = () => {
    setCurrentUser(null);
  };

  return (
    <CurrentUserContext value={{ user, login, logout, loading }}>
      {children}
    </CurrentUserContext>
  );
};

export default AuthContext;

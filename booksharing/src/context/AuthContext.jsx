import React, { createContext, useContext, useState } from "react";

export const CurrentUserContext = createContext(null);

const AuthContext = ({ children }) => {
  const [user, setCurrentUser] = useState(null);

  const login = async (email, password) => {
    // Perform login logic here (e.g., API call)
    // If login is successful, set the current user
    const response = await fetch("http://localhost:3000/api/users/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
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
    <CurrentUserContext value={{ user, login, logout }}>
      {children}
    </CurrentUserContext>
  );
};

export default AuthContext;

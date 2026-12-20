import React, { createContext, useState } from "react";

export const AuthorizationContext = createContext(null);

const ProcesContext = ({ children }) => {
  const [process, setProcess] = useState(true);
  return (
    <AuthorizationContext value={{ process, setProcess }}>
      {children}
    </AuthorizationContext>
  );
};

export default ProcesContext;

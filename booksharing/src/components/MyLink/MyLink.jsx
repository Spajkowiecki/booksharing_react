import React from "react";

export const MyLink = ({ to, children }) => {
  return <a href={to}>{children}</a>;
};

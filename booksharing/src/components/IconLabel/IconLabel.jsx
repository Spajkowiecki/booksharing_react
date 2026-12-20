import React from "react";
import styles from "./IconLabel.module.scss";
import Icon from "../Icon/Icon";
const IconLabel = ({ iconName, children, options }) => {
  return (
    <div className={styles.wrapper}>
      <Icon className={styles.icon} options={options} iconName={iconName} />
      {children}
    </div>
  );
};

export default IconLabel;

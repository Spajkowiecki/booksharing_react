import React from "react";
import Image from "../Image/Image";
import styles from "./Logotype.module.scss";

const Logotype = () => {
  return (
    <div className={styles.logotype}>
      <Image options={{ width: 40, height: 40 }} imageName="bookIcon_light" />
      <span>BookSharing</span>
    </div>
  );
};

export default Logotype;

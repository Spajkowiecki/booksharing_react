import { Link } from "react-router-dom";
import styles from "./ButtonLink.module.scss";

const ButtonLink = ({ to, children, variant }) => {
  return (
    <Link to={to} className={`${styles.buttonLink} ${variant}`}>
      {children}
    </Link>
  );
};
export default ButtonLink;

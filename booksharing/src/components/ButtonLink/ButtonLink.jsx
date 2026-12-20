import { Link } from "react-router-dom";
import styles from "./ButtonLink.module.scss";

const ButtonLink = ({
  to,
  children,
  variant,
  negative,
  className,
  onClick,
}) => {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`${styles.buttonLink} ${styles[variant]} ${
        negative ? styles.negative : ""
      } ${className || ""}`}
    >
      {children}
    </Link>
  );
};
export default ButtonLink;

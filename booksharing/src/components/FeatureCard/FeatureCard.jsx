import Icon from "../Icon/Icon";
import styles from "./FeatureCard.module.scss";

const FeatureCard = ({
  iconName,
  iconOptions = {},
  title,
  color = "blue",
  children,
}) => {
  return (
    <article className={`${styles.card} ${styles[color]}`}>
      <span className={styles.iconBox}>
        <Icon
          iconName={iconName}
          options={{
            width: 26,
            height: 26,
            fill: "currentColor",
            stroke: "none",
            ...iconOptions,
          }}
        />
      </span>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.text}>{children}</p>
    </article>
  );
};

export default FeatureCard;
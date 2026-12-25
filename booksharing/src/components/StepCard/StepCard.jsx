import styles from "./StepCard.module.scss";

const StepCard = ({ number, title, children }) => {
  return (
    <article className={styles.card}>
      <span className={styles.number}>{number}</span>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.text}>{children}</p>
    </article>
  );
};

export default StepCard;
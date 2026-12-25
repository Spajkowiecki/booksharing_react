import ButtonLink from "../ButtonLink/ButtonLink";
import styles from "./CtaBanner.module.scss";

const CtaBanner = ({ title, text, buttonText, to, onClick }) => {
  return (
    <section className={styles.wrapper}>
      <div className={styles.banner}>
        <div className={styles.content}>
          <h2 className={styles.title}>{title}</h2>
          <p className={styles.text}>{text}</p>
        </div>
        <ButtonLink to={to} onClick={onClick} variant="full" negative>
          {buttonText}
        </ButtonLink>
      </div>
    </section>
  );
};

export default CtaBanner;
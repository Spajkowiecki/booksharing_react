import styles from "./Section.module.scss";

const Section = ({ id, title, subtitle, variant, children }) => {
  return (
    <section
      id={id}
      className={`${styles.section} ${variant ? styles[variant] : ""}`}
    >
      <div className={styles.container}>
        {title && (
          <div className={styles.header}>
            <h2 className={styles.title}>{title}</h2>
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
};

export default Section;

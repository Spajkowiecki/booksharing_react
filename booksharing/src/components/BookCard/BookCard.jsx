import React from "react";
import styles from "./BookCard.module.scss";

//nazwy typow ofert po polsku (w bazie sa po angielsku)
const offerLabels = {
  lend: "Wypożyczenie",
  exchange: "Wymiana",
  sell: "Sprzedaż",
  free: "Za darmo",
};

//nazwy statusow po polsku
const statusLabels = {
  available: "Dostępna",
  lent: "Wypożyczona",
  unavailable: "Niedostępna",
};

const BookCard = ({ book, showOwner, showStatus, children }) => {
  //przy sprzedazy zamiast "Sprzedaz" pokazujemy cene
  let tagText = offerLabels[book.offer_type];
  if (book.offer_type === "sell") {
    tagText = `${Number(book.price).toFixed(2)} zł`;
  }

  return (
    <article className={styles.card}>
      {/* okladka - jak jest z Google to obrazek, jak nie ma to kolorowy prostokat */}
      {book.cover_url ? (
        <img
          className={styles.coverImage}
          src={book.cover_url}
          alt={`Okładka książki ${book.title}`}
          loading="lazy"
        />
      ) : (
        <div className={`${styles.cover} ${styles[book.offer_type]}`}>
          <span className={styles.coverTitle}>{book.title}</span>
          <span className={styles.coverAuthor}>{book.author}</span>
        </div>
      )}

      <div className={styles.info}>
        <h3 className={styles.title}>{book.title}</h3>
        <p className={styles.author}>{book.author}</p>

        {showOwner && (
          <p className={styles.owner}>Udostępnia: {book.owner_username}</p>
        )}

        <div className={styles.tags}>
          <span className={`${styles.tag} ${styles[book.offer_type]}`}>
            {tagText}
          </span>

          {showStatus && (
            <span className={styles.status}>{statusLabels[book.status]}</span>
          )}
        </div>
      </div>

      {/* tu mozna wstawic np. przyciski Edytuj / Usun */}
      {children && <div className={styles.actions}>{children}</div>}
    </article>
  );
};

export default BookCard;

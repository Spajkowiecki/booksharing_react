import React from "react";
import styles from "./GoogleBookCard.module.scss";

//karta ksiazki z GOOGLE (caly ksiegozbior) - nie ma tu oferty ani wlasciciela,
//jest za to plakietka jak ksiazka jest dostepna u nas w BookFlow
const GoogleBookCard = ({ book, onShowOffers }) => {
  //z "2023-05-10" biore sam rok
  let year = null;
  if (book.publishedDate) {
    year = book.publishedDate.slice(0, 4);
  }

  const isAvailable = book.availableCount > 0;

  return (
    <article className={`${styles.card} ${isAvailable ? styles.available : ""}`}>
      {/* plakietka NA okladce, w rogu */}
      {isAvailable && (
        <span className={styles.badge}>Dostępna w BookFlow</span>
      )}

      {book.coverUrl ? (
        <img
          className={styles.coverImage}
          src={book.coverUrl}
          alt={`Okładka książki ${book.title}`}
          loading="lazy"
        />
      ) : (
        <div className={styles.cover}>
          <span className={styles.coverTitle}>{book.title}</span>
          <span className={styles.coverAuthor}>{book.author}</span>
        </div>
      )}

      <div className={styles.info}>
        <h3 className={styles.title}>{book.title}</h3>
        <p className={styles.author}>{book.author}</p>
        {year && <p className={styles.meta}>Wydanie {year}</p>}
      </div>

      {isAvailable && (
        <button
          type="button"
          className={styles.offersButton}
          onClick={() => onShowOffers(book)}
        >
          {/* 1 oferta / 2-4 oferty / 5+ ofert - polska odmiana na szybko */}
          Zobacz {book.availableCount}{" "}
          {book.availableCount === 1
            ? "ofertę"
            : book.availableCount < 5
            ? "oferty"
            : "ofert"}
        </button>
      )}
    </article>
  );
};

export default GoogleBookCard;
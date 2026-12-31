import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import styles from "./UserLibrary.module.scss";
import BookCard from "../../components/BookCard/BookCard";

//BIBLIOTEKA UZYTKOWNIKA - wszystkie jego dostepne ksiazki
//wchodzi sie tu z nazwy wlasciciela na stronie ksiazki (potem tez z mapy "w okolicy")
function UserLibrary() {
  const { id } = useParams();

  const [owner, setOwner] = useState(null);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  //GET /api/users/:id/books (public)
  useEffect(() => {
    const getLibrary = async () => {
      setLoading(true);
      setErrorMessage("");

      try {
        const response = await fetch(
          `http://localhost:3000/api/users/${id}/books`,
        );
        const result = await response.json();
        console.log("[USER LIBRARY]", result);

        if (result.response === true) {
          setOwner(result.user);
          setBooks(result.books);
        } else if (result.error === "USER_NOT_FOUND") {
          setErrorMessage("Nie ma takiego użytkownika.");
        } else {
          setErrorMessage("Nie udało się pobrać biblioteki.");
        }
      } catch (error) {
        console.log("[USER LIBRARY ERROR]", error.message);
        setErrorMessage("Brak połączenia z serwerem.");
      } finally {
        setLoading(false);
      }
    };

    getLibrary();
  }, [id]);

  if (loading) {
    return <p className={styles.info}>Ładowanie biblioteki...</p>;
  }

  if (errorMessage) {
    return (
      <div className={styles.page}>
        <p className={styles.error}>{errorMessage}</p>
        <Link to="/catalogue" className={styles.backLink}>
          ← Wróć do katalogu
        </Link>
      </div>
    );
  }

  //1 ksiazka / 2-4 ksiazki / 5+ ksiazek
  let booksWord = "książek";
  if (books.length === 1) {
    booksWord = "książka";
  } else if (books.length >= 2 && books.length <= 4) {
    booksWord = "książki";
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <span className={styles.avatar}>
          {owner.username.slice(0, 2).toUpperCase()}
        </span>
        <div>
          <h1 className={styles.title}>Biblioteka: {owner.username}</h1>
          <p className={styles.subtitle}>
            {owner.city ? owner.city : "Miasto nie zostało podane"} ·{" "}
            {books.length} {booksWord} do udostępnienia
          </p>
        </div>
      </div>

      {books.length === 0 ? (
        <p className={styles.info}>
          Ten użytkownik nie udostępnia teraz żadnych książek.
        </p>
      ) : (
        <div className={styles.grid}>
          {books.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      )}
    </div>
  );
}

export default UserLibrary;

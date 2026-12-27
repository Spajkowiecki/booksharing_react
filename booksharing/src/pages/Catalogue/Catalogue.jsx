import React, { useEffect, useState } from "react";
import styles from "./Catalogue.module.scss";
import BookCard from "../../components/BookCard/BookCard";

function Catalogue() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  //pobranie ksiazek z backendu
  const getBooks = async (searchText) => {
    setLoading(true);
    setErrorMessage("");

    try {
      let url = "http://localhost:3000/api/books";

      //jezeli cos jest wpisane to dodajemy ?search=...
      if (searchText) {
        url = url + "?search=" + encodeURIComponent(searchText);
      }

      const response = await fetch(url);
      const result = await response.json();
      console.log("[CATALOGUE]", result);

      if (result.response === true) {
        setBooks(result.books);
      } else {
        setErrorMessage("Nie udało się pobrać książek.");
      }
    } catch (error) {
      console.log("[CATALOGUE ERROR]", error.message);
      setErrorMessage("Brak połączenia z serwerem.");
    } finally {
      setLoading(false);
    }
  };

  //przy wejsciu na strone pobieramy wszystkie ksiazki
  useEffect(() => {
    getBooks("");
  }, []);

  //wyszukiwanie po kliknieciu "Szukaj" albo Enter
  const handleSearch = (event) => {
    event.preventDefault();
    getBooks(search);
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Katalog</h1>
        <p className={styles.subtitle}>
          Książki, które udostępniają inni czytelnicy.
        </p>
      </div>

      <form onSubmit={handleSearch} className={styles.searchForm}>
        <label htmlFor="search" className={styles.srOnly}>
          Szukaj książki
        </label>
        <input
          id="search"
          type="search"
          className={styles.searchInput}
          placeholder="Szukaj po tytule albo autorze..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit" className={styles.searchButton}>
          Szukaj
        </button>
      </form>

      {loading && <p className={styles.info}>Ładowanie książek...</p>}

      {errorMessage && <p className={styles.error}>{errorMessage}</p>}

      {!loading && !errorMessage && books.length === 0 && (
        <p className={styles.info}>Nie znaleziono żadnych książek.</p>
      )}

      {!loading && books.length > 0 && (
        <div className={styles.grid}>
          {books.map((book) => (
            <BookCard key={book.id} book={book} showOwner />
          ))}
        </div>
      )}
    </div>
  );
}

export default Catalogue;

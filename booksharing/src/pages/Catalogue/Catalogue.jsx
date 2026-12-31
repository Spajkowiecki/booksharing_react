import React, { useEffect, useState } from "react";
import styles from "./Catalogue.module.scss";
import BookCard from "../../components/BookCard/BookCard";
import GoogleBookCard from "../../components/GoogleBookCard/GoogleBookCard";

//KATALOG ma 2 tryby (przelacznik na gorze):
// "google" = caly ksiegozbior z Google Books, z plakietka jak ksiazka jest u nas
// "local"  = tylko ksiazki udostepniane w BookFlow, alfabetycznie
function Catalogue() {
  const [mode, setMode] = useState("google");

  //pole wyszukiwania - wspolne dla obu trybow
  const [search, setSearch] = useState("");
  const [field, setField] = useState("all");

  //tryb LOCAL
  const [books, setBooks] = useState([]);

  //tryb GOOGLE
  const [googleBooks, setGoogleBooks] = useState([]);
  const [googlePage, setGooglePage] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);

  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  //LOCAL - GET /api/books?search=...
  const getLocalBooks = async (searchText) => {
    setLoading(true);
    setErrorMessage("");

    try {
      let url = "/api/books";
      if (searchText) {
        url = url + "?search=" + encodeURIComponent(searchText);
      }

      const response = await fetch(url);
      const result = await response.json();
      console.log("[CATALOGUE LOCAL]", result);

      if (result.response === true) {
        setBooks(result.books);
      } else {
        setErrorMessage("Nie udało się pobrać książek.");
      }
    } catch (error) {
      console.log("[CATALOGUE LOCAL ERROR]", error.message);
      setErrorMessage("Brak połączenia z serwerem.");
    } finally {
      setLoading(false);
    }
  };

  //GOOGLE - GET /api/books/google?q=...&field=...&page=...
  //page 0 = nowe wyszukiwanie (podmieniam liste), page > 0 = "Zaladuj wiecej" (dokladam na koniec)
  const getGoogleBooks = async (searchText, searchField, page) => {
    if (page === 0) {
      setLoading(true);
    } else {
      setLoadingMore(true);
    }
    setErrorMessage("");

    try {
      const url =
        "/api/books/google?q=" +
        encodeURIComponent(searchText) +
        "&field=" +
        searchField +
        "&page=" +
        page;

      const response = await fetch(url);
      const result = await response.json();
      console.log("[CATALOGUE GOOGLE]", result);

      if (result.response === true) {
        if (page === 0) {
          setGoogleBooks(result.books);
        } else {
          //google czasem powtarza ksiazki miedzy stronami -> wywalam duplikaty po googleBooksId
          setGoogleBooks((oldBooks) => {
            const newBooks = result.books.filter(
              (book) =>
                !oldBooks.some(
                  (old) => old.googleBooksId === book.googleBooksId,
                ),
            );
            return [...oldBooks, ...newBooks];
          });
        }
        setGooglePage(page);
        setHasMore(result.hasMore);
      } else {
        setErrorMessage("Google Books nie odpowiada, spróbuj za chwilę.");
      }
    } catch (error) {
      console.log("[CATALOGUE GOOGLE ERROR]", error.message);
      setErrorMessage("Brak połączenia z serwerem.");
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  //na start: ksiazki "na czasie" z google
  useEffect(() => {
    getGoogleBooks("", "all", 0);
  }, []);

  const handleSearch = (event) => {
    event.preventDefault();

    if (mode === "google") {
      getGoogleBooks(search, field, 0);
    } else {
      getLocalBooks(search);
    }
  };

  //zmiana trybu - czyszcze wyszukiwanie i laduje liste od nowa
  const changeMode = (newMode) => {
    if (newMode === mode) {
      return;
    }
    setMode(newMode);
    setSearch("");
    setField("all");

    if (newMode === "google") {
      getGoogleBooks("", "all", 0);
    } else {
      getLocalBooks("");
    }
  };

  //klik "Zobacz oferty" na karcie z google -> przechodze do BookFlow i szukam po ISBN
  const showOffers = (book) => {
    setMode("local");
    setField("all");
    setSearch(book.isbn);
    getLocalBooks(book.isbn);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Katalog</h1>
        <p className={styles.subtitle}>
          {mode === "google"
            ? "Przeglądaj cały księgozbiór. Książki oznaczone plakietką ktoś już udostępnia w BookFlow."
            : "Książki, które udostępniają inni czytelnicy, ułożone alfabetycznie."}
        </p>
      </div>

      {/* PRZELACZNIK trybow */}
      <div className={styles.tabs}>
        <button
          type="button"
          className={`${styles.tab} ${mode === "google" ? styles.activeTab : ""}`}
          onClick={() => changeMode("google")}
        >
          Cały księgozbiór
        </button>
        <button
          type="button"
          className={`${styles.tab} ${mode === "local" ? styles.activeTab : ""}`}
          onClick={() => changeMode("local")}
        >
          Dostępne w BookFlow
        </button>
      </div>

      <form onSubmit={handleSearch} className={styles.searchForm}>
        {/* wybor pola tylko w google, w BookFlow szukam od razu po tytule, autorze i ISBN */}
        {mode === "google" && (
          <>
            <label htmlFor="field" className={styles.srOnly}>
              Szukaj po
            </label>
            <select
              id="field"
              className={styles.fieldSelect}
              value={field}
              onChange={(e) => setField(e.target.value)}
            >
              <option value="all">Wszystko</option>
              <option value="title">Tytuł</option>
              <option value="author">Autor</option>
              <option value="isbn">ISBN</option>
            </select>
          </>
        )}

        <label htmlFor="search" className={styles.srOnly}>
          Szukaj książki
        </label>
        <input
          id="search"
          type="search"
          className={styles.searchInput}
          placeholder={
            mode === "google"
              ? "Wpisz tytuł, autora albo ISBN..."
              : "Szukaj po tytule, autorze albo ISBN..."
          }
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit" className={styles.searchButton}>
          Szukaj
        </button>
      </form>

      {loading && <p className={styles.info}>Ładowanie książek...</p>}

      {errorMessage && <p className={styles.error}>{errorMessage}</p>}

      {/* ===== TRYB GOOGLE ===== */}
      {mode === "google" && !loading && !errorMessage && (
        <>
          {googleBooks.length === 0 ? (
            <p className={styles.info}>Nie znaleziono żadnych książek.</p>
          ) : (
            <div className={styles.grid}>
              {googleBooks.map((book) => (
                <GoogleBookCard
                  key={book.googleBooksId}
                  book={book}
                  onShowOffers={showOffers}
                />
              ))}
            </div>
          )}

          {hasMore && (
            <button
              type="button"
              className={styles.loadMoreButton}
              disabled={loadingMore}
              onClick={() => getGoogleBooks(search, field, googlePage + 1)}
            >
              {loadingMore ? "Ładuję..." : "Załaduj więcej"}
            </button>
          )}
        </>
      )}

      {/* ===== TRYB LOCAL ===== */}
      {mode === "local" && !loading && !errorMessage && (
        <>
          {books.length === 0 ? (
            <p className={styles.info}>Nie znaleziono żadnych książek.</p>
          ) : (
            <div className={styles.grid}>
              {books.map((book) => (
                <BookCard key={book.id} book={book} showOwner />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Catalogue;

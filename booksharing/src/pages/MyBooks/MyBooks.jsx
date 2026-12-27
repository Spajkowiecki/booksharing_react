import React, { useEffect, useState } from "react";
import styles from "./MyBooks.module.scss";
import BookCard from "../../components/BookCard/BookCard";
import BookForm from "../../components/BookForm/BookForm";

function MyBooks() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  //ktory formularz jest otwarty: dodawanie albo edycja konkretnej ksiazki
  const [showAddForm, setShowAddForm] = useState(false);
  const [bookToEdit, setBookToEdit] = useState(null);

  //MOJE KSIAZKI - GET /api/books/my (potrzebna sesja wiec credentials)
  const getMyBooks = async () => {
    setLoading(true);
    setErrorMessage("");

    try {
      const response = await fetch("http://localhost:3000/api/books/my", {
        credentials: "include",
      });
      const result = await response.json();
      console.log("[MY BOOKS]", result);

      if (result.response === true) {
        setBooks(result.books);
      } else {
        setErrorMessage("Nie udało się pobrać twoich książek.");
      }
    } catch (error) {
      console.log("[MY BOOKS ERROR]", error.message);
      setErrorMessage("Brak połączenia z serwerem.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getMyBooks();
  }, []);

  //USUWANIE - DELETE /api/books/:id
  const handleDelete = async (book) => {
    const isSure = window.confirm(`Na pewno usunąć "${book.title}"?`);
    if (!isSure) {
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:3000/api/books/" + book.id,
        {
          method: "DELETE",
          credentials: "include",
        }
      );
      const result = await response.json();
      console.log("[DELETE BOOK]", result);

      if (result.response === true) {
        //wywalam z listy bez ponownego fetcha
        setBooks(books.filter((b) => b.id !== book.id));
      } else {
        setErrorMessage("Nie udało się usunąć książki.");
      }
    } catch (error) {
      console.log("[DELETE BOOK ERROR]", error.message);
      setErrorMessage("Brak połączenia z serwerem.");
    }
  };

  const openAddForm = () => {
    setBookToEdit(null);
    setShowAddForm(true);
  };

  const openEditForm = (book) => {
    setShowAddForm(false);
    setBookToEdit(book);
    //formularz jest na gorze strony wiec scroll do gory
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const closeForm = () => {
    setShowAddForm(false);
    setBookToEdit(null);
  };

  //po zapisie zamykam formularz i pobieram liste od nowa (zeby byly dane z bazy)
  const handleSaved = () => {
    closeForm();
    getMyBooks();
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Moje książki</h1>
          <p className={styles.subtitle}>
            Książki, które udostępniasz innym czytelnikom.
          </p>
        </div>

        {!showAddForm && !bookToEdit && (
          <button
            type="button"
            className={styles.addButton}
            onClick={openAddForm}
          >
            + Dodaj książkę
          </button>
        )}
      </div>

      {showAddForm && <BookForm onSaved={handleSaved} onCancel={closeForm} />}

      {/* key = id, zeby przy zmianie ksiazki formularz zaczynal od nowa */}
      {bookToEdit && (
        <BookForm
          key={bookToEdit.id}
          bookToEdit={bookToEdit}
          onSaved={handleSaved}
          onCancel={closeForm}
        />
      )}

      {loading && <p className={styles.info}>Ładowanie książek...</p>}

      {errorMessage && <p className={styles.error}>{errorMessage}</p>}

      {!loading && !errorMessage && books.length === 0 && (
        <div className={styles.empty}>
          <p className={styles.emptyTitle}>Nie masz jeszcze żadnych książek</p>
          <p className={styles.info}>
            Dodaj pierwszą po numerze ISBN, a pojawi się w katalogu.
          </p>
        </div>
      )}

      {!loading && books.length > 0 && (
        <div className={styles.grid}>
          {books.map((book) => (
            <BookCard key={book.id} book={book} showStatus>
              <button
                type="button"
                className={styles.editButton}
                onClick={() => openEditForm(book)}
              >
                Edytuj
              </button>
              <button
                type="button"
                className={styles.deleteButton}
                onClick={() => handleDelete(book)}
              >
                Usuń
              </button>
            </BookCard>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyBooks;
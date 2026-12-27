import React, { useState } from "react";
import styles from "./BookForm.module.scss";

//backend czasem daje bledy typu "[isbn]: Podaj numer ISBN", ucinam to [isbn]: bo user tego nie potrzebuje
const cleanMessage = (message) => {
  return message.replace(/^\[.*?\]:\s*/, "");
};

//JEDEN formularz do dwoch rzeczy:
// - bez bookToEdit = DODAWANIE (najpierw szukamy po ISBN w google)
// - z bookToEdit = EDYCJA (ISBN juz jest, zmieniamy tylko oferte, opis itd.)
const BookForm = ({ bookToEdit, onSaved, onCancel }) => {
  const isEditing = bookToEdit ? true : false;

  //krok 1 - ISBN i podglad z google (tylko przy dodawaniu)
  const [isbn, setIsbn] = useState("");
  const [preview, setPreview] = useState(null);
  const [isSearching, setIsSearching] = useState(false);

  //krok 2 - dane oferty, przy edycji startujemy od tego co jest w bazie
  const [offerType, setOfferType] = useState(
    isEditing ? bookToEdit.offer_type : "lend"
  );
  const [price, setPrice] = useState(
    isEditing && bookToEdit.price ? bookToEdit.price : ""
  );
  const [description, setDescription] = useState(
    isEditing && bookToEdit.description ? bookToEdit.description : ""
  );
  const [review, setReview] = useState(
    isEditing && bookToEdit.review ? bookToEdit.review : ""
  );
  const [rating, setRating] = useState(
    isEditing && bookToEdit.rating ? String(bookToEdit.rating) : ""
  );

  const [errors, setErrors] = useState([]);
  const [isSending, setIsSending] = useState(false);

  //SZUKANIE PO ISBN - GET /api/books/lookup?isbn=...
  const handleSearch = async (event) => {
    event.preventDefault();
    setErrors([]);
    setPreview(null);

    if (isbn.trim() === "") {
      setErrors(["Wpisz numer ISBN z tyłu okładki."]);
      return;
    }

    setIsSearching(true);

    try {
      const response = await fetch(
        "http://localhost:3000/api/books/lookup?isbn=" +
          encodeURIComponent(isbn),
        { credentials: "include" }
      );
      const result = await response.json();
      console.log("[LOOKUP]", result);

      if (result.response === true) {
        setPreview(result.book);
      } else if (result.error === "GOOGLE_BOOK_NOT_FOUND") {
        setErrors([
          "Nie znaleziono książki o tym numerze ISBN. Sprawdź, czy dobrze go przepisałeś.",
        ]);
      } else if (result.error === "GOOGLE_API_ERROR") {
        setErrors(["Google Books nie odpowiada, spróbuj za chwilę."]);
      } else {
        setErrors(result.errors.map(cleanMessage));
      }
    } catch (error) {
      console.log("[LOOKUP ERROR]", error.message);
      setErrors(["Brak połączenia z serwerem."]);
    } finally {
      setIsSearching(false);
    }
  };

  //ZAPIS - POST /api/books (dodanie) albo PUT /api/books/:id (edycja)
  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrors([]);

    //puste pola wysylam jako null, liczby jako liczby (backend sprawdza typy!)
    const bookData = {
      description: description.trim() === "" ? null : description.trim(),
      review: review.trim() === "" ? null : review.trim(),
      rating: rating === "" ? null : Number(rating),
      offerType: offerType,
      price: offerType === "sell" ? Number(price) : null,
    };

    let url = "http://localhost:3000/api/books";
    let method = "POST";

    if (isEditing) {
      url = "http://localhost:3000/api/books/" + bookToEdit.id;
      method = "PUT";
    } else {
      bookData.isbn = preview.isbn;
    }

    setIsSending(true);

    try {
      const response = await fetch(url, {
        method: method,
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(bookData),
      });
      const result = await response.json();
      console.log("[SAVE BOOK]", result);

      if (result.response === true) {
        onSaved();
      } else if (Array.isArray(result.errors) && result.errors.length > 0) {
        setErrors(result.errors.map(cleanMessage));
      } else {
        setErrors(["Nie udało się zapisać książki."]);
      }
    } catch (error) {
      console.log("[SAVE BOOK ERROR]", error.message);
      setErrors(["Brak połączenia z serwerem."]);
    } finally {
      setIsSending(false);
    }
  };

  //dane do podgladu: przy edycji z bazy, przy dodawaniu z google
  let shownBook = null;
  if (isEditing) {
    shownBook = {
      title: bookToEdit.title,
      author: bookToEdit.author,
      coverUrl: bookToEdit.cover_url,
      isbn: bookToEdit.isbn,
    };
  } else if (preview) {
    shownBook = preview;
  }

  return (
    <section className={styles.panel}>
      <div className={styles.panelHeader}>
        <h2 className={styles.panelTitle}>
          {isEditing ? "Edytuj ofertę" : "Dodaj książkę"}
        </h2>
        <button type="button" className={styles.closeButton} onClick={onCancel}>
          Anuluj
        </button>
      </div>

      {/* KROK 1 - wyszukiwanie po ISBN, tylko przy dodawaniu */}
      {!isEditing && (
        <form onSubmit={handleSearch} className={styles.isbnForm}>
          <div className={styles.field}>
            <label htmlFor="isbn" className={styles.label}>
              Numer ISBN
            </label>
            <input
              id="isbn"
              type="text"
              className={styles.input}
              placeholder="np. 978-83-63625-21-4"
              value={isbn}
              onChange={(e) => setIsbn(e.target.value)}
            />
            <span className={styles.hint}>
              Znajdziesz go z tyłu okładki, nad kodem kreskowym. Myślniki możesz
              zostawić.
            </span>
          </div>
          <button
            type="submit"
            className={styles.secondaryButton}
            disabled={isSearching}
          >
            {isSearching ? "Szukam..." : "Szukaj w Google Books"}
          </button>
        </form>
      )}

      {errors.length > 0 && (
        <ul className={styles.errors}>
          {errors.map((error) => (
            <li key={error}>{error}</li>
          ))}
        </ul>
      )}

      {/* podglad ksiazki - okladka, tytul, autor */}
      {shownBook && (
        <div className={styles.preview}>
          {shownBook.coverUrl ? (
            <img
              className={styles.previewCover}
              src={shownBook.coverUrl}
              alt={`Okładka książki ${shownBook.title}`}
            />
          ) : (
            <div className={styles.previewNoCover}>Brak okładki</div>
          )}
          <div className={styles.previewInfo}>
            <p className={styles.previewTitle}>{shownBook.title}</p>
            <p className={styles.previewAuthor}>{shownBook.author}</p>
            <p className={styles.previewMeta}>
              ISBN: {shownBook.isbn}
              {shownBook.publishedDate &&
                ` · wydanie ${shownBook.publishedDate.slice(0, 4)}`}
            </p>
            {!isEditing && (
              <p className={styles.previewMeta}>Dane z Google Books</p>
            )}
          </div>
        </div>
      )}

      {/* KROK 2 - oferta, pokazuje sie dopiero jak mamy ksiazke */}
      {shownBook && (
        <form onSubmit={handleSubmit} className={styles.offerForm}>
          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="offerType" className={styles.label}>
                Co chcesz zrobić z książką?
              </label>
              <select
                id="offerType"
                className={styles.input}
                value={offerType}
                onChange={(e) => setOfferType(e.target.value)}
              >
                <option value="lend">Wypożyczyć</option>
                <option value="exchange">Wymienić</option>
                <option value="sell">Sprzedać</option>
                <option value="free">Oddać za darmo</option>
              </select>
            </div>

            {/* cena TYLKO przy sprzedazy */}
            {offerType === "sell" && (
              <div className={styles.field}>
                <label htmlFor="price" className={styles.label}>
                  Cena (zł)
                </label>
                <input
                  id="price"
                  type="number"
                  min="1"
                  step="0.01"
                  className={styles.input}
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </div>
            )}

            <div className={styles.field}>
              <label htmlFor="rating" className={styles.label}>
                Twoja ocena
              </label>
              <select
                id="rating"
                className={styles.input}
                value={rating}
                onChange={(e) => setRating(e.target.value)}
              >
                <option value="">Bez oceny</option>
                <option value="5">5 - świetna</option>
                <option value="4">4 - dobra</option>
                <option value="3">3 - średnia</option>
                <option value="2">2 - słaba</option>
                <option value="1">1 - nie polecam</option>
              </select>
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="description" className={styles.label}>
              Stan egzemplarza
            </label>
            <textarea
              id="description"
              className={styles.textarea}
              rows="2"
              maxLength="1000"
              placeholder="np. Stan dobry, lekko pozaginane rogi."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="review" className={styles.label}>
              Twoja recenzja
            </label>
            <textarea
              id="review"
              className={styles.textarea}
              rows="4"
              maxLength="3000"
              placeholder="Co sądzisz o tej książce? Komu byś ją polecił?"
              value={review}
              onChange={(e) => setReview(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className={styles.primaryButton}
            disabled={isSending}
          >
            {isSending
              ? "Zapisuję..."
              : isEditing
              ? "Zapisz zmiany"
              : "Dodaj do moich książek"}
          </button>
        </form>
      )}
    </section>
  );
};

export default BookForm;
import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import styles from "./BookDetails.module.scss";
import { CurrentUserContext } from "../../context/AuthContext";

//to samo co w BookCard - nazwy po polsku
const offerLabels = {
  lend: "Wypożyczenie",
  exchange: "Wymiana",
  sell: "Sprzedaż",
  free: "Za darmo",
};

const statusLabels = {
  available: "Dostępna",
  lent: "Wypożyczona",
  unavailable: "Niedostępna",
};

function BookDetails() {
  //id z adresu /books/:id
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(CurrentUserContext);

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  //FORMULARZ PROSBY
  const [showRequestForm, setShowRequestForm] = useState(false);
  const [requestMessage, setRequestMessage] = useState("");
  const [myBooks, setMyBooks] = useState([]); //tylko przy wymianie - co moge dac w zamian
  const [offeredBookId, setOfferedBookId] = useState("");
  const [requestErrors, setRequestErrors] = useState([]);
  const [requestSent, setRequestSent] = useState(false);
  const [isSending, setIsSending] = useState(false);

  //JEDNA KSIAZKA - GET /api/books/:id (public)
  useEffect(() => {
    const getBook = async () => {
      setLoading(true);
      setErrorMessage("");

      try {
        const response = await fetch("http://localhost:3000/api/books/" + id);
        const result = await response.json();
        console.log("[BOOK DETAILS]", result);

        if (result.response === true) {
          setBook(result.book);
        } else if (result.error === "BOOK_NOT_FOUND") {
          setErrorMessage(
            "Tej książki nie ma w BookFlow. Mogła zostać usunięta.",
          );
        } else {
          setErrorMessage("Nie udało się pobrać książki.");
        }
      } catch (error) {
        console.log("[BOOK DETAILS ERROR]", error.message);
        setErrorMessage("Brak połączenia z serwerem.");
      } finally {
        setLoading(false);
      }
    };

    getBook();
  }, [id]);

  //klik "Popros o ksiazke" - pokazuje formularz, przy wymianie pobiera MOJE dostepne ksiazki
  const openRequestForm = async () => {
    setShowRequestForm(true);
    setRequestErrors([]);

    if (book.offer_type !== "exchange") {
      return;
    }

    try {
      const response = await fetch("http://localhost:3000/api/books/my", {
        credentials: "include",
      });
      const result = await response.json();

      if (result.response === true) {
        //na wymiane tylko te ktore sa dostepne
        setMyBooks(result.books.filter((b) => b.status === "available"));
      }
    } catch (error) {
      console.log("[MY BOOKS FOR EXCHANGE ERROR]", error.message);
    }
  };

  //WYSLANIE PROSBY - POST /api/requests
  const handleRequestSubmit = async (event) => {
    event.preventDefault();
    setRequestErrors([]);

    if (book.offer_type === "exchange" && offeredBookId === "") {
      setRequestErrors(["Wybierz książkę, którą dasz w zamian."]);
      return;
    }

    setIsSending(true);

    try {
      const response = await fetch("http://localhost:3000/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          bookId: book.id,
          message: requestMessage,
          offeredBookId: offeredBookId === "" ? null : Number(offeredBookId),
        }),
      });
      const result = await response.json();
      console.log("[SEND REQUEST]", result);

      if (result.response === true) {
        setRequestSent(true);
        setShowRequestForm(false);
      } else {
        setRequestErrors(result.errors);
      }
    } catch (error) {
      console.log("[SEND REQUEST ERROR]", error.message);
      setRequestErrors(["Brak połączenia z serwerem."]);
    } finally {
      setIsSending(false);
    }
  };

  if (loading) {
    return <p className={styles.info}>Ładowanie książki...</p>;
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

  //czy to moja ksiazka (zalogowany user = wlasciciel)
  const isMine = user && user.id === book.owner_id;

  //przy sprzedazy pokazuje cene zamiast "Sprzedaz"
  let offerText = offerLabels[book.offer_type];
  if (book.offer_type === "sell") {
    offerText = `Sprzedaż · ${Number(book.price).toFixed(2)} zł`;
  }

  //gwiazdki: 4 -> ★★★★☆
  let stars = null;
  if (book.rating) {
    stars = "★".repeat(book.rating) + "☆".repeat(5 - book.rating);
  }

  return (
    <div className={styles.page}>
      {/* navigate(-1) = wstecz, tam skad user przyszedl (katalog albo moje ksiazki) */}
      <button
        type="button"
        className={styles.backLink}
        onClick={() => navigate(-1)}
      >
        ← Wróć
      </button>

      <div className={styles.layout}>
        {/* LEWA STRONA - okladka */}
        <div className={styles.coverColumn}>
          {book.cover_url ? (
            <img
              className={styles.coverImage}
              src={book.cover_url}
              alt={`Okładka książki ${book.title}`}
            />
          ) : (
            <div className={`${styles.cover} ${styles[book.offer_type]}`}>
              <span className={styles.coverTitle}>{book.title}</span>
              <span className={styles.coverAuthor}>{book.author}</span>
            </div>
          )}
        </div>

        {/* PRAWA STRONA - dane */}
        <div className={styles.infoColumn}>
          <div className={styles.tags}>
            <span className={`${styles.tag} ${styles[book.offer_type]}`}>
              {offerText}
            </span>
            <span className={styles.status}>{statusLabels[book.status]}</span>
          </div>

          <h1 className={styles.title}>{book.title}</h1>
          <p className={styles.author}>{book.author}</p>
          <p className={styles.meta}>ISBN: {book.isbn}</p>

          {/* wlasciciel + miasto */}
          <div className={styles.ownerBox}>
            <span className={styles.avatar}>
              {book.owner_username.slice(0, 2).toUpperCase()}
            </span>
            <div>
              {/* klik w nazwe -> cala biblioteka tego usera */}
              <Link to={`/users/${book.owner_id}`} className={styles.ownerName}>
                {book.owner_username}
              </Link>
              <p className={styles.ownerCity}>
                {book.owner_city
                  ? book.owner_city
                  : "Miasto nie zostało podane"}
              </p>
            </div>
          </div>

          {/* AKCJA - zalezy kto oglada */}
          <div className={styles.actionBox}>
            {!user && (
              <Link to="/login" className={styles.primaryButton}>
                Zaloguj się, aby poprosić o książkę
              </Link>
            )}

            {isMine && (
              <>
                <p className={styles.actionInfo}>To Twoja książka.</p>
                <Link to="/myBooks" className={styles.secondaryButton}>
                  Edytuj w „Moich książkach”
                </Link>
              </>
            )}

            {user && !isMine && book.status !== "available" && (
              <p className={styles.actionInfo}>
                Ta książka jest teraz niedostępna. Zajrzyj później.
              </p>
            )}

            {user &&
              !isMine &&
              book.status === "available" &&
              !showRequestForm &&
              !requestSent && (
                <button
                  type="button"
                  className={styles.primaryButton}
                  onClick={openRequestForm}
                >
                  {book.offer_type === "exchange"
                    ? "Zaproponuj wymianę"
                    : "Poproś o książkę"}
                </button>
              )}

            {requestSent && (
              <p className={styles.success}>
                Prośba wysłana! Odpowiedź właściciela zobaczysz w{" "}
                <Link to="/mySharings">„Moich udostępnieniach”</Link>.
              </p>
            )}
          </div>

          {/* FORMULARZ PROSBY */}
          {showRequestForm && (
            <form onSubmit={handleRequestSubmit} className={styles.requestForm}>
              {book.offer_type === "exchange" && (
                <div className={styles.field}>
                  <label htmlFor="offeredBook" className={styles.label}>
                    Co dasz w zamian?
                  </label>
                  {myBooks.length === 0 ? (
                    <p className={styles.actionInfo}>
                      Nie masz dostępnych książek na wymianę. Dodaj jakąś w{" "}
                      <Link to="/myBooks">„Moich książkach”</Link>.
                    </p>
                  ) : (
                    <select
                      id="offeredBook"
                      className={styles.input}
                      value={offeredBookId}
                      onChange={(e) => setOfferedBookId(e.target.value)}
                    >
                      <option value="">Wybierz swoją książkę...</option>
                      {myBooks.map((b) => (
                        <option key={b.id} value={b.id}>
                          {b.title} ({b.author})
                        </option>
                      ))}
                    </select>
                  )}
                </div>
              )}

              <div className={styles.field}>
                <label htmlFor="requestMessage" className={styles.label}>
                  Wiadomość do właściciela (opcjonalnie)
                </label>
                <textarea
                  id="requestMessage"
                  className={styles.textarea}
                  rows="3"
                  maxLength="1000"
                  placeholder="np. Mogę odebrać w weekend w centrum."
                  value={requestMessage}
                  onChange={(e) => setRequestMessage(e.target.value)}
                />
              </div>

              {requestErrors.length > 0 && (
                <ul className={styles.errors}>
                  {requestErrors.map((err) => (
                    <li key={err}>{err}</li>
                  ))}
                </ul>
              )}

              <div className={styles.formButtons}>
                <button
                  type="submit"
                  className={styles.primaryButton}
                  disabled={isSending}
                >
                  {isSending ? "Wysyłam..." : "Wyślij prośbę"}
                </button>
                <button
                  type="button"
                  className={styles.secondaryButton}
                  onClick={() => setShowRequestForm(false)}
                >
                  Anuluj
                </button>
              </div>
            </form>
          )}

          {/* STAN EGZEMPLARZA */}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Stan egzemplarza</h2>
            <p className={styles.text}>
              {book.description
                ? book.description
                : "Właściciel nie opisał stanu książki."}
            </p>
          </section>

          {/* RECENZJA WLASCICIELA */}
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Recenzja właściciela</h2>
            {stars && (
              <p
                className={styles.stars}
                aria-label={`Ocena ${book.rating} na 5`}
              >
                {stars}{" "}
                <span className={styles.ratingNumber}>{book.rating}/5</span>
              </p>
            )}
            <p className={styles.text}>
              {book.review
                ? book.review
                : "Właściciel nie dodał jeszcze recenzji."}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

export default BookDetails;

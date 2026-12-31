import React from "react";
import { Link } from "react-router-dom";
import styles from "./RequestCard.module.scss";

//statusy prosby po polsku
const statusLabels = {
  pending: "Czeka na odpowiedź",
  accepted: "Przyjęta",
  rejected: "Odrzucona",
  cancelled: "Anulowana",
  completed: "Przekazana",
  returned: "Zwrócona",
};

const offerLabels = {
  lend: "Wypożyczenie",
  exchange: "Wymiana",
  sell: "Sprzedaż",
  free: "Za darmo",
};

//JEDNA PROSBA na liscie "Moje udostepnienia"
//type = "incoming" (ktos prosi o MOJA ksiazke) albo "outgoing" (ja prosze o cudza)
//onChangeStatus(request, "accepted") - zmiana statusu robi strona, nie karta
const RequestCard = ({ request, type, onChangeStatus, isBusy }) => {
  const isIncoming = type === "incoming";

  //druga osoba: przy przychodzacej - proszacy, przy wyslanej - wlasciciel
  const otherUserId = isIncoming ? request.requester_id : request.owner_id;
  const otherUsername = isIncoming
    ? request.requester_username
    : request.owner_username;
  const otherCity = isIncoming ? request.requester_city : request.owner_city;
  const otherEmail = isIncoming ? request.requester_email : request.owner_email;

  //zakonczone prosby sa wyszarzone
  const isFinished =
    ["rejected", "cancelled", "returned"].includes(request.status) ||
    (request.status === "completed" && request.offer_type !== "lend");

  let offerText = offerLabels[request.offer_type];
  if (request.offer_type === "sell") {
    offerText = `Sprzedaż · ${Number(request.price).toFixed(2)} zł`;
  }

  //"2026-12-31T13:05:02.000Z" -> "31.12.2026"
  const date = new Date(request.created_at).toLocaleDateString("pl-PL");

  return (
    <article className={`${styles.card} ${isFinished ? styles.finished : ""}`}>
      {/* miniaturka okladki */}
      <Link to={`/books/${request.book_id}`} className={styles.coverLink}>
        {request.book_cover ? (
          <img className={styles.cover} src={request.book_cover} alt="" />
        ) : (
          <div className={styles.noCover}>{request.book_title}</div>
        )}
      </Link>

      <div className={styles.body}>
        <div className={styles.topRow}>
          <Link to={`/books/${request.book_id}`} className={styles.title}>
            {request.book_title}
          </Link>
          <span className={`${styles.status} ${styles[request.status]}`}>
            {statusLabels[request.status]}
          </span>
        </div>

        <p className={styles.meta}>
          {offerText} · {date}
        </p>

        {/* kto prosi / do kogo prosze */}
        <p className={styles.person}>
          {isIncoming ? "Prosi: " : "Właściciel: "}
          <Link to={`/users/${otherUserId}`} className={styles.personLink}>
            {otherUsername}
          </Link>
          {otherCity && ` · ${otherCity}`}
        </p>

        {/* przy wymianie - co w zamian */}
        {request.offered_title && (
          <p className={styles.exchange}>
            W zamian: <strong>{request.offered_title}</strong>
          </p>
        )}

        {request.message && (
          <p className={styles.message}>„{request.message}”</p>
        )}

        {/* mail widac DOPIERO po akceptacji (backend daje null wczesniej) */}
        {otherEmail && (
          <p className={styles.email}>
            Kontakt: <a href={`mailto:${otherEmail}`}>{otherEmail}</a>
          </p>
        )}

        {/* PRZYCISKI - zaleza od tego czy to moja ksiazka i jaki jest status */}
        <div className={styles.actions}>
          {isIncoming && request.status === "pending" && (
            <>
              <button
                type="button"
                className={styles.acceptButton}
                disabled={isBusy}
                onClick={() => onChangeStatus(request, "accepted")}
              >
                Przyjmij
              </button>
              <button
                type="button"
                className={styles.rejectButton}
                disabled={isBusy}
                onClick={() => onChangeStatus(request, "rejected")}
              >
                Odrzuć
              </button>
            </>
          )}

          {isIncoming && request.status === "accepted" && (
            <button
              type="button"
              className={styles.acceptButton}
              disabled={isBusy}
              onClick={() => onChangeStatus(request, "completed")}
            >
              Książka przekazana
            </button>
          )}

          {isIncoming &&
            request.status === "completed" &&
            request.offer_type === "lend" && (
              <button
                type="button"
                className={styles.acceptButton}
                disabled={isBusy}
                onClick={() => onChangeStatus(request, "returned")}
              >
                Książka zwrócona
              </button>
            )}

          {/* anulowac moze: proszacy (pending i accepted) i wlasciciel (accepted) */}
          {((!isIncoming &&
            (request.status === "pending" || request.status === "accepted")) ||
            (isIncoming && request.status === "accepted")) && (
            <button
              type="button"
              className={styles.rejectButton}
              disabled={isBusy}
              onClick={() => onChangeStatus(request, "cancelled")}
            >
              Anuluj
            </button>
          )}
        </div>
      </div>
    </article>
  );
};

export default RequestCard;

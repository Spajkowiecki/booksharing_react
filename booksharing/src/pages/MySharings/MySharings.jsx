import React, { useEffect, useState } from "react";
import styles from "./MySharings.module.scss";
import RequestCard from "../../components/RequestCard/RequestCard";

//co pytamy przed zmiana statusu (zeby nikt nie kliknal przez przypadek)
const confirmTexts = {
  accepted:
    "Przyjąć tę prośbę? Książka zniknie z katalogu, a inne prośby o nią zostaną odrzucone.",
  rejected: "Odrzucić tę prośbę?",
  cancelled: "Anulować tę prośbę?",
  completed: "Potwierdzasz, że książka została przekazana?",
  returned: "Potwierdzasz, że książka wróciła do Ciebie?",
};

//MOJE UDOSTEPNIENIA - 2 zakladki:
// "incoming" = prosby o MOJE ksiazki (przyjmij / odrzuc / przekazana / zwrocona)
// "outgoing" = MOJE prosby o cudze ksiazki (anuluj)
function MySharings() {
  const [tab, setTab] = useState("incoming");

  const [incoming, setIncoming] = useState([]);
  const [outgoing, setOutgoing] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [isBusy, setIsBusy] = useState(false);

  //pobieram OBIE listy naraz (Promise.all), bo licznik w zakladkach potrzebuje obu
  const getRequests = async () => {
    setErrorMessage("");

    try {
      const [incomingResponse, outgoingResponse] = await Promise.all([
        fetch("http://localhost:3000/api/requests/incoming", {
          credentials: "include",
        }),
        fetch("http://localhost:3000/api/requests/outgoing", {
          credentials: "include",
        }),
      ]);
      const incomingResult = await incomingResponse.json();
      const outgoingResult = await outgoingResponse.json();
      console.log("[REQUESTS]", incomingResult, outgoingResult);

      if (
        incomingResult.response === true &&
        outgoingResult.response === true
      ) {
        setIncoming(incomingResult.requests);
        setOutgoing(outgoingResult.requests);
      } else {
        setErrorMessage("Nie udało się pobrać próśb.");
      }
    } catch (error) {
      console.log("[REQUESTS ERROR]", error.message);
      setErrorMessage("Brak połączenia z serwerem.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getRequests();
  }, []);

  //ZMIANA STATUSU - PUT /api/requests/:id/status
  const changeStatus = async (request, newStatus) => {
    const isSure = window.confirm(confirmTexts[newStatus]);
    if (!isSure) {
      return;
    }

    setIsBusy(true);
    setErrorMessage("");

    try {
      const response = await fetch(
        `http://localhost:3000/api/requests/${request.id}/status`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ status: newStatus }),
        },
      );
      const result = await response.json();
      console.log("[CHANGE STATUS]", result);

      if (result.response === true) {
        //po akceptacji zmieniaja sie tez INNE prosby (auto-odrzucenie), wiec pobieram wszystko od nowa
        await getRequests();
      } else {
        setErrorMessage(result.errors[0]);
      }
    } catch (error) {
      console.log("[CHANGE STATUS ERROR]", error.message);
      setErrorMessage("Brak połączenia z serwerem.");
    } finally {
      setIsBusy(false);
    }
  };

  //ile czeka na moja odpowiedz / ile moich jest aktywnych - do licznikow w zakladkach
  const incomingPending = incoming.filter((r) => r.status === "pending").length;
  const outgoingActive = outgoing.filter(
    (r) => r.status === "pending" || r.status === "accepted",
  ).length;

  const list = tab === "incoming" ? incoming : outgoing;

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Moje udostępnienia</h1>
        <p className={styles.subtitle}>
          Prośby o twoje książki i twoje prośby o książki innych.
        </p>
      </div>

      <div className={styles.tabs}>
        <button
          type="button"
          className={`${styles.tab} ${tab === "incoming" ? styles.activeTab : ""}`}
          onClick={() => setTab("incoming")}
        >
          Prośby do mnie
          {incomingPending > 0 && (
            <span className={styles.badge}>{incomingPending}</span>
          )}
        </button>
        <button
          type="button"
          className={`${styles.tab} ${tab === "outgoing" ? styles.activeTab : ""}`}
          onClick={() => setTab("outgoing")}
        >
          Moje prośby
          {outgoingActive > 0 && (
            <span className={styles.badgeLight}>{outgoingActive}/3</span>
          )}
        </button>
      </div>

      {loading && <p className={styles.info}>Ładowanie próśb...</p>}

      {errorMessage && <p className={styles.error}>{errorMessage}</p>}

      {!loading && list.length === 0 && (
        <div className={styles.empty}>
          {tab === "incoming"
            ? "Nikt jeszcze nie poprosił o twoje książki."
            : "Nie wysłałeś jeszcze żadnej prośby. Znajdź coś w Katalogu."}
        </div>
      )}

      {!loading && list.length > 0 && (
        <div className={styles.list}>
          {list.map((request) => (
            <RequestCard
              key={request.id}
              request={request}
              type={tab}
              onChangeStatus={changeStatus}
              isBusy={isBusy}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default MySharings;

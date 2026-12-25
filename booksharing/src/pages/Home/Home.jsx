import { useContext } from "react";
import styles from "./Home.module.scss";
import Image from "../../components/Image/Image";
import ButtonLink from "../../components/ButtonLink/ButtonLink";
import Section from "../../components/Section/Section";
import FeatureCard from "../../components/FeatureCard/FeatureCard";
import StepCard from "../../components/StepCard/StepCard";
import CtaBanner from "../../components/CtaBanner/CtaBanner";
import { AuthorizationContext } from "../../context/ProcesContext";

function Home() {
  const { setProcess } = useContext(AuthorizationContext);

  return (
    <>
      <div className={styles.background}>
        <div className={styles.hero}>
          <div className={styles.heroMain}>
            <div className={styles.heroCta}>
              <span className={styles.pill}>
                Wypożycz | Wymień | Kup | Odbierz za darmo
              </span>
              <h1 className={styles.heroTitle}>Daj drugie życie książkom.</h1>
              <p className={styles.heroSubTitle}>
                Wymieniaj, wypożyczaj i udostępniaj książki innym czytelnikom.
                Dołącz do społeczności BookFlow i odkrywaj nowe lektury.
              </p>
            </div>
            <div className={styles.userControl}>
              <ButtonLink
                className={styles.heroButton}
                variant="full"
                to="/login"
                onClick={() => setProcess(false)}
              >
                Dołącz do BookFlow
              </ButtonLink>
              <ButtonLink
                className={styles.heroButton}
                variant="full"
                negative
                to="/catalogue"
              >
                Przeglądaj książki
              </ButtonLink>
            </div>
          </div>
          <div className={styles.heroSub}>
            <Image
              className={styles.image}
              options={{ width: 750, height: 650 }}
              imageName="subimage-hero"
              alt="Dwie osoby wymieniają się książkami"
            />
          </div>
        </div>
      </div>

      <Section
        id="sposoby"
        variant="white"
        title="Cztery sposoby na jedną książkę"
        subtitle="Przy każdej książce wybierasz, co chcesz z nią zrobić. Reszta to rozmowa z drugim czytelnikiem."
      >
        <div className={styles.cardsGrid}>
          <FeatureCard iconName="book" color="blue" title="Wypożyczenie">
            Pożyczasz na określony czas, a książka wraca na twoją półkę.
          </FeatureCard>
          <FeatureCard iconName="loop2" color="green" title="Wymiana">
            Twoja książka za cudzą. Obie strony wychodzą z czymś nowym.
          </FeatureCard>
          <FeatureCard
            iconName="saving"
            iconOptions={{ stroke: "currentColor" }}
            color="purple"
            title="Sprzedaż"
          >
            Ustalasz cenę, a kupujący odbiera książkę osobiście.
          </FeatureCard>
          <FeatureCard iconName="heart" color="orange" title="Za darmo">
            Oddajesz książkę komuś, kto naprawdę chce ją przeczytać.
          </FeatureCard>
        </div>
      </Section>

      <Section id="jak" title="Jak to działa">
        <div className={styles.stepsGrid}>
          <StepCard number={1} title="Dodaj książkę">
            Wpisz tytuł i autora, a potem wybierz, czy chcesz ją wypożyczyć,
            wymienić, sprzedać czy oddać.
          </StepCard>
          <StepCard number={2} title="Odbierz prośbę">
            Inny czytelnik wysyła prośbę o książkę. Ty decydujesz, czy ją
            przyjąć.
          </StepCard>
          <StepCard number={3} title="Przekaż z rąk do rąk">
            Umawiacie się na przekazanie, a status książki zmienia się w
            aplikacji.
          </StepCard>
        </div>
      </Section>

      <CtaBanner
        title="Masz książki, które czekają na półce?"
        text="Załóż konto i dodaj pierwszą z nich. Ktoś już na nią czeka."
        buttonText="Załóż konto"
        to="/login"
        onClick={() => setProcess(false)}
      />
    </>
  );
}

export default Home;

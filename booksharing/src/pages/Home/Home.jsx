import { Link } from "react-router-dom";
import styles from "./Home.module.scss";
import Image from "../../components/Image/Image";
import ButtonLink from "../../components/ButtonLink/ButtonLink";
import Section from "../../components/Section/Section";
import IconLabel from "../../components/IconLabel/IconLabel";
import Icon from "../../components/Icon/Icon";

function Home() {
  return (
    <>
      <div className={styles.background}>
        {/* <div className={styles.content}>
        <div className={styles.leftContent}>
          <h1 className={styles.heading}>
            Share Books.{" "}
            <span className={styles.highlight}>Discover Stories.</span>
          </h1>
          <p className={styles.paragraph}>
            Give your books a new life and discover your next favorite read.
            Connect with readers, exchange books, and share the joy of reading
            with BookFlow.
          </p>
          <div className={styles.buttonContainer}>
            <Link to="/register" className={styles.register}>
              Get Started
            </Link>
            <Link to="/catalogue" className={styles.catalogue}>
              Browse Catalogue
            </Link>
          </div>
          <p className={styles.note}>Read more. Share more. Waste less.</p>
        </div>
        <div className={styles.rightContent}>
          <Image className={styles.image} imageName="persons_sharing_books" />
        </div>
      </div> */}

        <div className={styles.hero}>
          <div className={styles.heroMain}>
            <div className={styles.heroCta}>
              <h1 className={styles.heroTitle}>
                DAJ DRUGIE <br /> ŻYCIE KSIĄŻKOM.
              </h1>
              <p className={styles.heroSubTitle}>
                Wymień, wypożyczaj i udostępniaj książki z innymi czytelnikami.
                Dołącz do społeczności BookFlow i odkrywaj nowe lektury.
              </p>
            </div>
            <div className={styles.userControl}>
              <ButtonLink className={styles.heroButton} variant="full" to="">
                Dołącz do BookFlow
              </ButtonLink>
              <ButtonLink
                className={styles.heroButton}
                variant="full"
                negative
                to=""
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
            />
          </div>
        </div>
      </div>
      <div className={styles.wrapper}>
        <div className={styles.content}>
          <div>
            <Section title="Jak to działa?">
              <ul className={styles.iconsList}>
                <li>
                  <IconLabel
                    options={{
                      width: 100,
                      height: 100,
                      stroke: "rgb(55, 55, 255)",
                    }}
                    iconName="open-book"
                  >
                    Dodaj książki
                  </IconLabel>
                </li>
                <li>
                  <IconLabel
                    options={{
                      width: 100,
                      height: 100,
                      stroke: "rgb(55, 55, 255)",
                    }}
                    iconName="search"
                  >
                    Znajdź lektury
                  </IconLabel>
                </li>
                <li>
                  <IconLabel
                    options={{
                      width: 100,
                      height: 100,
                      stroke: "rgb(55, 55, 255)",
                    }}
                    iconName="calendar"
                  >
                    Umów się
                  </IconLabel>
                </li>
                <li>
                  <IconLabel
                    options={{
                      width: 100,
                      height: 100,
                      stroke: "rgb(55, 55, 255)",
                    }}
                    iconName="heart"
                  >
                    Ciesz się lekturą
                  </IconLabel>
                </li>
              </ul>
            </Section>
            <Section title="Korzyści">
              <ul className={styles.iconsList}>
                <li>
                  <IconLabel
                    options={{
                      width: 100,
                      height: 100,
                      fill: "rgb(255, 218, 55)",
                      stroke: "rgb(255, 218, 55)",
                    }}
                    iconName="saving"
                  >
                    Oszczędzasz
                  </IconLabel>
                </li>
                <li>
                  <IconLabel
                    options={{
                      width: 100,
                      height: 100,
                      stroke: "rgb(57, 184, 25)",
                    }}
                    iconName="leaf"
                  >
                    Dbasz o środowisko
                  </IconLabel>
                </li>
                <li>
                  <IconLabel
                    options={{
                      width: 100,
                      height: 100,
                      stroke: "rgb(55, 55, 255)",
                    }}
                    iconName="friends"
                  >
                    Poznajesz ludzi
                  </IconLabel>
                </li>
                <li>
                  <IconLabel
                    options={{
                      width: 100,
                      height: 100,
                      stroke: "rgb(55, 55, 255)",
                      fill: "rgb(55, 55, 255)",
                    }}
                    iconName="books"
                  >
                    Więcej książek
                  </IconLabel>
                </li>
              </ul>
            </Section>
            <Section>xD</Section>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;

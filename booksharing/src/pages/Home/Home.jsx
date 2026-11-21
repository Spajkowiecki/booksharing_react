import { Link } from "react-router-dom";
import styles from "./Home.module.scss";
import Image from "../../components/Image/Image";
import ButtonLink from "../../components/ButtonLink/ButtonLink";

function Home() {
  return (
    <div className={styles.background}>
      <div className={styles.content}>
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
            <ButtonLink to="/">TEST</ButtonLink>
          </div>
          <p className={styles.note}>Read more. Share more. Waste less.</p>
        </div>
        <div className={styles.rightContent}>
          <Image className={styles.image} imageName="persons_sharing_books" />
        </div>
      </div>
    </div>
  );
}

export default Home;

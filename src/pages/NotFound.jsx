import { Link } from "react-router-dom";
import styles from "./NotFound.module.css";

export default function NotFound() {
  return (
    <div className={styles.wrap}>
      <h1 className={styles.h1}>404</h1>
      <p className={styles.p}>Страница не найдена.</p>
      <Link className={styles.link} to="/">
        ← На главную
      </Link>
    </div>
  );
}

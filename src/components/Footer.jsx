import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <span>Лабораторная работа №6 — React + Router + Fetch</span>
        <span className={styles.hint}>API: OpenWeather</span>
      </div>
    </footer>
  );
}
